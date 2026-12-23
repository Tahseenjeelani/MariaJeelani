import Link from 'next/link';
import {
  ArrowRight,
  ArrowUpRight,
  Braces,
  Code2,
  Layers3,
  MousePointer2,
  Sparkles,
  Workflow,
} from 'lucide-react';
import { services } from '@/lib/services';
import { Reveal, SectionLabel } from '@/components/ui/Reveal';

const visualBySlug: Record<string, 'web' | 'app' | 'flow' | 'automation'> = {
  'website-development': 'web',
  'progressive-web-apps': 'app',
  'custom-software': 'flow',
  'business-automation': 'automation',
};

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
            <Link href="/services" className="text-link">
              Compare all services <ArrowRight size={17} aria-hidden="true" />
            </Link>
          </div>
        </Reveal>
        <div className="service-grid">
          {services.map((service, index) => (
            <Reveal key={service.slug} delay={index * 0.08}>
              <article className={`service-card service-${service.color}`}>
                <div className="service-top">
                  <span>0{index + 1} / AVAILABLE NOW</span>
                  <service.icon size={23} strokeWidth={1.4} aria-hidden="true" />
                </div>
                <ServiceVisual type={visualBySlug[service.slug]} />
                <h3>{service.title}</h3>
                <p>{service.summary}</p>
                <p className="service-benefit">{service.benefits[0]}</p>
                <ul aria-label={`${service.title} includes`}>
                  {service.features.slice(0, 3).map((item) => (
                    <li key={item}>
                      <span aria-hidden="true" />
                      {item}
                    </li>
                  ))}
                </ul>
                <Link
                  href={`/services/${service.slug}`}
                  className="service-link"
                  aria-label={`Explore ${service.title} service`}
                >
                  Explore Service <ArrowUpRight size={19} aria-hidden="true" />
                </Link>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal className="service-bottom">
          <span>
            <Sparkles size={17} aria-hidden="true" /> Not sure which service you need?
          </span>
          <Link href="/start-project?category=other" className="text-link">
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
