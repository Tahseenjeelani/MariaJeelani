import type { Metadata } from 'next';
import { About } from '@/components/About';
import { Approach } from '@/components/Approach';
import { PageHero } from '@/components/PageHero';
import { CtaSection } from '@/components/CtaSection';

export const metadata: Metadata = {
  title: 'About Us — A Digital Solutions Company for Growing Businesses',
  description:
    'Maria Jeelani is an emerging digital solutions company helping startups, SMEs and established businesses with websites, PWAs, custom software and automation. Learn our vision, mission, values and approach.',
  alternates: { canonical: '/about' },
  openGraph: {
    title: 'About Us | Maria Jeelani',
    description:
      'An emerging digital solutions company: business-first thinking, thoughtful design and reliable engineering.',
    url: '/about',
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'About Maria Jeelani' }],
  },
};

export default function AboutPage() {
  return (
    <main id="main-content">
      <PageHero
        eyebrow="ABOUT US"
        title={<>About Maria Jeelani</>}
        intro="A digital solutions company for growing businesses — combining business analysis, thoughtful design and reliable engineering under one roof."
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
