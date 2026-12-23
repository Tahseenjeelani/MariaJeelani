'use client';

import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Search } from 'lucide-react';
import { projects } from '@/lib/projects';
import { ProjectCard } from '@/components/ProjectCard';

const filters = ['All projects', 'Applications', 'Platforms'] as const;

export function PortfolioGallery() {
  const [filter, setFilter] = useState<(typeof filters)[number]>('All projects');
  const [query, setQuery] = useState('');

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    return projects.filter((project) => {
      const matchesFilter = filter === 'All projects' || project.filter === filter;
      const matchesQuery =
        !q ||
        [project.title, project.category, project.description, project.businessProblem]
          .join(' ')
          .toLowerCase()
          .includes(q);
      return matchesFilter && matchesQuery;
    });
  }, [filter, query]);

  return (
    <div>
      <div className="work-toolbar portfolio-toolbar">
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
        <div className="portfolio-search">
          <label htmlFor="portfolio-search">Search projects</label>
          <Search size={16} aria-hidden="true" />
          <input
            id="portfolio-search"
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search by name, category or problem…"
            autoComplete="off"
          />
        </div>
      </div>
      <p className="sample-note portfolio-note">
        <span aria-hidden="true" /> CONCEPT PREVIEWS / SAMPLE DATA — NOT CLIENT PROJECTS
      </p>
      {visible.length > 0 ? (
        <motion.div layout className="project-grid" id="project-grid">
          <AnimatePresence mode="popLayout">
            {visible.map((project, index) => (
              <ProjectCard key={project.slug} project={project} index={index} />
            ))}
          </AnimatePresence>
        </motion.div>
      ) : (
        <div className="portfolio-empty" role="status">
          <h3>No projects match your search</h3>
          <p>Try a different keyword, or clear the search to browse the full portfolio.</p>
          <button
            type="button"
            className="button button-outline"
            onClick={() => {
              setQuery('');
              setFilter('All projects');
            }}
          >
            Clear search &amp; filters
          </button>
        </div>
      )}
    </div>
  );
}
