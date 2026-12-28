import type { Metadata } from 'next';
import { Contact } from '@/components/Contact';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { canonical, site, socialImages } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Contact — Discuss Your Project or Request a Quote',
  description: `Contact ${site.name} to discuss a website, progressive web application, custom business software or automation project. Share a few details and we will reply with sensible next steps.`,
  alternates: canonical('/contact'),
  openGraph: {
    title: `Contact | ${site.name}`,
    description:
      'Send a project enquiry: websites, PWAs, custom business software and automation for growing businesses.',
    ...(site.url ? { url: '/contact' } : {}),
    images: socialImages(`Contact ${site.name}`),
  },
};

export default function ContactPage() {
  return (
    <main id="main-content">
      <div className="container breadcrumbs-bar">
        <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Contact' }]} />
      </div>
      <Contact />
    </main>
  );
}
