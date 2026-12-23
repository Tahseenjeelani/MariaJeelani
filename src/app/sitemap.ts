import type { MetadataRoute } from 'next';
import { site } from '@/lib/site';
import { projects } from '@/lib/projects';
import { services } from '@/lib/services';

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: site.url, changeFrequency: 'monthly', priority: 1 },
    { url: `${site.url}/services`, changeFrequency: 'monthly', priority: 0.9 },
    ...services.map((service) => ({
      url: `${site.url}/services/${service.slug}`,
      changeFrequency: 'monthly' as const,
      priority: 0.85,
    })),
    { url: `${site.url}/portfolio`, changeFrequency: 'monthly', priority: 0.9 },
    ...projects.map((project) => ({
      url: `${site.url}/portfolio/${project.slug}`,
      changeFrequency: 'monthly' as const,
      priority: 0.8,
    })),
    { url: `${site.url}/business-solutions`, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${site.url}/about`, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${site.url}/contact`, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${site.url}/start-project`, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${site.url}/privacy`, changeFrequency: 'yearly', priority: 0.3 },
    { url: `${site.url}/terms`, changeFrequency: 'yearly', priority: 0.3 },
  ];
}
