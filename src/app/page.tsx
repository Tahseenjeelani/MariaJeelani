import { Sparkles } from 'lucide-react';
import { Hero } from '@/components/Hero';
import { Work } from '@/components/Work';
import { Services } from '@/components/Services';
import { Solutions } from '@/components/Solutions';
import { Approach } from '@/components/Approach';
import { About } from '@/components/About';
import { Contact } from '@/components/Contact';
import { site } from '@/lib/site';

const capabilities = [
  { label: 'WEBSITE DEVELOPMENT', href: '/#services' },
  { label: 'PROGRESSIVE WEB APPS', href: '/#services' },
  { label: 'CUSTOM BUSINESS SOFTWARE', href: '/#services' },
  { label: 'BUSINESS AUTOMATION', href: '/#services' },
];

export default function Home() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'Maria Jeelani',
    alternateName: 'MJ Digital',
    url: site.url,
    logo: `${site.url}/brand/mj-monogram.svg`,
    description: site.description,
    knowsAbout: [
      'Website development',
      'Progressive web applications',
      'Custom business software',
      'Business automation',
    ],
  };
  return (
    <main id="main-content">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }}
      />
      <Hero />
      <div className="capability-strip">
        <div className="container">
          {capabilities.map((capability) => (
            <span className="capability-item" key={capability.label}>
              <a href={capability.href}>{capability.label}</a>
              <Sparkles aria-hidden="true" />
            </span>
          ))}
        </div>
      </div>
      <Services />
      <Work />
      <Solutions />
      <Approach />
      <About />
      <Contact />
    </main>
  );
}
