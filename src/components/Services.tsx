import Link from 'next/link';
import {
  ArrowRight,
  ArrowUpRight,
  Braces,
  Code2,
  Globe2,
  Layers3,
  MousePointer2,
  Sparkles,
} from 'lucide-react';
import { Reveal, SectionLabel } from '@/components/ui/Reveal';

const services = [
  {
    number: '01',
    title: 'Bespoke websites.',
    description:
      'Distinctive by design. Built to perform. Websites that turn a first impression into a lasting connection.',
    capabilities: ['Brand-led experiences', 'Responsive development', 'SEO & performance'],
    category: 'website',
    color: 'violet',
    icon: Globe2,
  },
  {
    number: '02',
    title: 'Progressive web apps.',
    description:
      'The reach of the web. The feel of an app. Thoughtful digital products for the way your business actually works.',
    capabilities: ['App-like experiences', 'Workflow digitization', 'Practical integrations'],
    category: 'pwa',
    color: 'mint',
    icon: Layers3,
  },
  {
    number: '03',
    title: 'Custom business software.',
    description:
      'Less friction. More possibility. Purpose-built tools that make complex operations feel beautifully simple.',
    capabilities: ['Business requirements', 'Custom workflows', 'Scalable architecture'],
    category: 'software',
    color: 'blue',
    icon: Braces,
  },
];

export function Services() {
  return (
    <section id="services" className="section services-section" aria-labelledby="services-heading">
      <div className="container">
        <Reveal>
          <SectionLabel number="02">WHAT WE CREATE</SectionLabel>
        </Reveal>
        <Reveal className="section-heading">
          <div>
            <h2 id="services-heading">
              Not just digital.
              <br />
              <span className="text-muted">Digital that does more.</span>
            </h2>
          </div>
          <div className="section-heading-aside">
            <p>
              Design is the beginning.
              <br />
              Solving the right problem is the point.
            </p>
          </div>
        </Reveal>
        <div className="service-grid">
          {services.map((service, index) => (
            <Reveal key={service.number} delay={index * 0.08}>
              <article className={`service-card service-${service.color}`}>
                <div className="service-top">
                  <span>0{index + 1} /</span>
                  <service.icon size={23} strokeWidth={1.4} />
                </div>
                <ServiceVisual type={index} />
                <h3>{service.title}</h3>
                <p>{service.description}</p>
                <ul>
                  {service.capabilities.map((item) => (
                    <li key={item}>
                      <span />
                      {item}
                    </li>
                  ))}
                </ul>
                <Link href={`/?category=${service.category}#contact`} className="service-link">
                  Let’s build something <ArrowUpRight size={19} />
                </Link>
              </article>
            </Reveal>
          ))}
        </div>
        <Reveal className="service-bottom">
          <span>
            <Sparkles size={17} /> A bigger idea? We like those.
          </span>
          <Link href="/?category=other#contact" className="text-link">
            Tell us what you’re thinking <ArrowRight size={17} />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}

function ServiceVisual({ type }: { type: number }) {
  if (type === 0)
    return (
      <div className="service-visual service-visual-web" aria-hidden="true">
        <div className="service-browser">
          <div>
            <i />
            <i />
            <i />
          </div>
          <span />
          <span />
          <span />
          <div className="service-browser-block">
            <Sparkles size={26} />
          </div>
        </div>
        <div className="service-pointer">
          <MousePointer2 size={22} fill="currentColor" />
          <span>Made to stand out.</span>
        </div>
      </div>
    );
  if (type === 1)
    return (
      <div className="service-visual service-visual-app" aria-hidden="true">
        <div className="app-orbit" />
        <div className="app-tile tile-one">
          <Layers3 size={29} />
        </div>
        <div className="app-tile tile-two">
          <Code2 size={25} />
        </div>
        <div className="app-tile tile-three">
          <Sparkles size={25} />
        </div>
        <span className="app-dot dot-one" />
        <span className="app-dot dot-two" />
      </div>
    );
  return (
    <div className="service-visual service-visual-flow" aria-hidden="true">
      <div className="flow-line" />
      <div className="flow-node node-one">
        <Layers3 size={22} />
      </div>
      <div className="flow-node node-two">
        <Braces size={25} />
      </div>
      <div className="flow-node node-three">
        <Sparkles size={22} />
      </div>
      <span className="flow-tag">BUILT AROUND YOU.</span>
    </div>
  );
}
