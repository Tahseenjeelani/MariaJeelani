import type { Metadata } from 'next';
import { About } from '@/components/About';
import { Approach } from '@/components/Approach';
import { PageHero } from '@/components/PageHero';
import { CtaSection } from '@/components/CtaSection';
import { canonical, site, socialImages } from '@/lib/site';

export const metadata: Metadata = {
  title: 'About Us — A Multidisciplinary Business Solutions Company',
  description: `${site.name} is a multidisciplinary business and technology solutions company helping startups, SMEs and established businesses with websites, PWAs, custom software and automation. Learn our vision, mission, values and approach.`,
  alternates: canonical('/about'),
  openGraph: {
    title: `About Us | ${site.name}`,
    description:
      'A multidisciplinary business solutions company: business-first thinking, thoughtful design and reliable engineering.',
    ...(site.url ? { url: '/about' } : {}),
    images: socialImages(`About ${site.name}`),
  },
};

export default function AboutPage() {
  return (
    <main id="main-content">
      <PageHero
        eyebrow="ABOUT US"
        title={<>About {site.name}</>}
        intro="A multidisciplinary business and technology solutions company — combining business analysis, thoughtful design and reliable engineering under one roof."
        breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'About Us' }]}
      />
      <About />
      <Approach />
      <CtaSection
        heading="Work with a partner that starts with your problem"
        intro="Tell us what you are trying to improve. We will respond with sensible next steps, honest scope and clear pricing conversations — no pressure."
      />
    </main>
  );
}
