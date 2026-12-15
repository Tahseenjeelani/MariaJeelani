import { Sparkles } from 'lucide-react';
import { Hero } from '@/components/Hero';
import { Work } from '@/components/Work';
import { Services } from '@/components/Services';
import { Approach } from '@/components/Approach';
import { About } from '@/components/About';
import { Contact } from '@/components/Contact';
import { site } from '@/lib/site';

export default function Home() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'Maria Jeelani',
    alternateName: 'MJ Digital',
    url: site.url,
    logo: `${site.url}/brand/mj-monogram.svg`,
    description: site.description,
  };
  return (
    <main id="main-content">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }}
      />
      <Hero />
      <div className="capability-strip" aria-label="Our capabilities">
        <div className="container">
          <span>THOUGHTFUL DESIGN</span>
          <Sparkles />
          <span>POWERFUL ENGINEERING</span>
          <Sparkles />
          <span>REAL-WORLD SOLUTIONS</span>
          <Sparkles />
          <span>EXTRAORDINARY POSSIBILITIES</span>
          <Sparkles />
        </div>
      </div>
      <Work />
      <Services />
      <Approach />
      <About />
      <Contact />
    </main>
  );
}
