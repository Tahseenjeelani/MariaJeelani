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
  Truck,
  Workflow,
  Briefcase,
} from 'lucide-react';
import { Reveal, SectionLabel } from '@/components/ui/Reveal';

const services = [
  {
    number: '01',
    title: 'Website Development',
    description:
      'Professional, responsive websites designed to establish credibility, attract customers and generate enquiries.',
    benefit: 'A credible online presence that turns visitors into enquiries.',
    capabilities: [
      'Responsive, mobile-first design',
      'Clear calls to action',
      'Fast, accessible & SEO-ready',
    ],
    category: 'website',
    cta: 'Explore Website Services',
    color: 'violet',
    icon: Globe2,
    visual: 'web' as const,
  },
  {
    number: '02',
    title: 'Progressive Web Applications',
    description:
      'Installable web applications that provide an app-like experience across supported devices, without traditional app-store distribution.',
    benefit: 'App-like convenience for customers and teams, without app-store friction.',
    capabilities: [
      'App-like experience in the browser',
      'Built around real workflows',
      'Works across phones, tablets & desktops',
    ],
    category: 'pwa',
    cta: 'Explore PWA Services',
    color: 'mint',
    icon: Layers3,
    visual: 'app' as const,
  },
  {
    number: '03',
    title: 'Custom Business Software',
    description:
      'Tailored applications designed around your specific business processes, workflows and operational requirements.',
    benefit: 'One system shaped to how your business actually works — not the other way round.',
    capabilities: [
      'Requirements-led scoping',
      'Custom workflows & reporting',
      'Maintainable, scalable foundations',
    ],
    category: 'software',
    cta: 'Explore Business Software',
    color: 'blue',
    icon: Braces,
    visual: 'flow' as const,
  },
  {
    number: '04',
    title: 'Business Automation',
    description:
      'Digital workflows that reduce repetitive manual tasks, improve accuracy and increase operational efficiency.',
    benefit: 'Less time re-typing, chasing and compiling — more time on the real work.',
    capabilities: [
      'Digitise repetitive manual steps',
      'Connect existing tools & data',
      'Clear approvals & audit trails',
    ],
    category: 'workflow',
    cta: 'Explore Automation',
    color: 'cyan',
    icon: Workflow,
    visual: 'automation' as const,
  },
];

const futureServices = [
  {
    title: 'Logistics & Supply Chain Solutions',
    description:
      'Planned services to support shipment coordination, tracking and supply-chain operations. This division is not operational yet.',
    icon: Truck,
  },
  {
    title: 'Business & Administrative Services',
    description:
      'Planned business administration support to help organisations run day-to-day operations more efficiently. Not yet operational.',
    icon: Briefcase,
  },
];

export function Services() {
  return (
    <section id="services" className="section services-section" aria-labelledby="services-heading">
      <div className="container">
        <Reveal>
          <SectionLabel number="01">OUR SERVICES</SectionLabel>
        </Reveal>
        <Reveal className="section-heading">
          <div>
            <h2 id="services-heading">
              What we can build
              <br />
              <span className="text-muted">for your business.</span>
            </h2>
          </div>
          <div className="section-heading-aside">
            <p>
              Four services available now — each designed around a practical business problem, not a
              technology trend.
            </p>
            <Link href="#portfolio" className="text-link">
              See examples in our portfolio <ArrowRight size={17} aria-hidden="true" />
            </Link>
          </div>
        </Reveal>
        <div className="service-grid">
          {services.map((service, index) => (
            <Reveal key={service.number} delay={index * 0.08}>
              <article className={`service-card service-${service.color}`}>
                <div className="service-top">
                  <span>{service.number} / AVAILABLE NOW</span>
                  <service.icon size={23} strokeWidth={1.4} aria-hidden="true" />
                </div>
                <ServiceVisual type={service.visual} />
                <h3>{service.title}</h3>
                <p>{service.description}</p>
                <p className="service-benefit">{service.benefit}</p>
                <ul aria-label={`${service.title} includes`}>
                  {service.capabilities.map((item) => (
                    <li key={item}>
                      <span aria-hidden="true" />
                      {item}
                    </li>
                  ))}
                </ul>
                <Link
                  href={`/?category=${service.category}#contact`}
                  className="service-link"
                  aria-label={`${service.cta} — enquire about ${service.title}`}
                >
                  {service.cta} <ArrowUpRight size={19} aria-hidden="true" />
                </Link>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal className="future-services">
          <div className="future-services-heading">
            <span className="coming-soon-badge">
              <span aria-hidden="true" /> COMING SOON
            </span>
            <h3>Planned future services</h3>
            <p>
              These services are in development and are not available to order yet. We are sharing
              them early so you know where Maria Jeelani is heading.
            </p>
          </div>
          <div className="future-service-grid">
            {futureServices.map((service) => (
              <article className="future-service-card" key={service.title}>
                <service.icon size={24} strokeWidth={1.4} aria-hidden="true" />
                <div>
                  <h4>{service.title}</h4>
                  <p>{service.description}</p>
                  <Link
                    href="/?category=other#contact"
                    className="text-link"
                    aria-label={`Register your interest in ${service.title}`}
                  >
                    Register your interest <ArrowUpRight size={16} aria-hidden="true" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </Reveal>

        <Reveal className="service-bottom">
          <span>
            <Sparkles size={17} aria-hidden="true" /> Not sure which service you need?
          </span>
          <Link href="/?category=other#contact" className="text-link">
            Describe your problem and we’ll advise <ArrowRight size={17} aria-hidden="true" />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}

function ServiceVisual({ type }: { type: 'web' | 'app' | 'flow' | 'automation' }) {
  if (type === 'web')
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
          <span>Built to convert.</span>
        </div>
      </div>
    );
  if (type === 'app')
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
  if (type === 'automation')
    return (
      <div className="service-visual service-visual-flow" aria-hidden="true">
        <div className="flow-line" />
        <div className="flow-node node-one">
          <Workflow size={22} />
        </div>
        <div className="flow-node node-two">
          <Braces size={25} />
        </div>
        <div className="flow-node node-three">
          <Sparkles size={22} />
        </div>
        <span className="flow-tag">FEWER MANUAL TASKS.</span>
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
