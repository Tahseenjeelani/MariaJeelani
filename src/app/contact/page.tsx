import type { Metadata } from 'next';
import { Contact } from '@/components/Contact';
import { Breadcrumbs } from '@/components/Breadcrumbs';

export const metadata: Metadata = {
  title: 'Contact — Discuss Your Project or Request a Quote',
  description:
    'Contact Maria Jeelani to discuss a website, progressive web application, custom business software or automation project. Share a few details and we will reply with sensible next steps.',
  alternates: { canonical: '/contact' },
  openGraph: {
    title: 'Contact | Maria Jeelani',
    description:
      'Send a project enquiry: websites, PWAs, custom business software and automation for growing businesses.',
    url: '/contact',
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'Contact Maria Jeelani' }],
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
