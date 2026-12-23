import { notFound, permanentRedirect } from 'next/navigation';
import { getProject } from '@/lib/projects';

/**
 * Legacy route: project details now live under /portfolio/[slug].
 * Permanent redirect keeps old links and bookmarks working.
 */
export default async function LegacyWorkPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();
  permanentRedirect(`/portfolio/${project.slug}`);
}
