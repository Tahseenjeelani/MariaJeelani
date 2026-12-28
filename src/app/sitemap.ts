import type { MetadataRoute } from 'next';
import { absoluteUrl, site } from '@/lib/site';
import { projects } from '@/lib/projects';
import { services } from '@/lib/services';

export default function sitemap(): MetadataRoute.Sitemap {
  // Sitemap URLs must be absolute. Do not publish a placeholder domain.
  if (!site.url) return [];

  const routes: MetadataRoute.Sitemap = [
    { url: absoluteUrl(), changeFrequency: 'monthly', priority: 1 },
    { url: absoluteUrl('/services'), changeFrequency: 'monthly', priority: 0.9 },
    ...services.map((service) => ({
      url: absoluteUrl(`/services/${service.slug}`),
      changeFrequency: 'monthly' as const,
      priority: 0.85,
    })),
    { url: absoluteUrl('/portfolio'), changeFrequency: 'monthly', priority: 0.9 },
    ...projects.map((project) => ({
      url: absoluteUrl(`/portfolio/${project.slug}`),
      changeFrequency: 'monthly' as const,
      priority: 0.8,
    })),
    { url: absoluteUrl('/business-solutions'), changeFrequency: 'monthly', priority: 0.8 },
    { url: absoluteUrl('/about'), changeFrequency: 'monthly', priority: 0.7 },
    { url: absoluteUrl('/contact'), changeFrequency: 'monthly', priority: 0.7 },
    { url: absoluteUrl('/start-project'), changeFrequency: 'monthly', priority: 0.8 },
    { url: absoluteUrl('/privacy'), changeFrequency: 'yearly', priority: 0.3 },
    { url: absoluteUrl('/terms'), changeFrequency: 'yearly', priority: 0.3 },
  ];
  return routes;
}
