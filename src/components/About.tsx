import { ArrowUpRight, BadgeCheck, Focus, Gauge, ScanLine } from 'lucide-react';
import { Reveal, SectionLabel } from '@/components/ui/Reveal';
import { Monogram } from '@/components/ui/Logo';

const principles = [
  {
    icon: Focus,
    title: 'Business-first thinking.',
    text: 'We start with what your business needs, not what is trending.',
  },
  {
    icon: ScanLine,
    title: 'Thoughtful by design.',
    text: 'Every detail earns its place. Every interaction has a purpose.',
  },
  {
    icon: BadgeCheck,
    title: 'Reliable engineering.',
    text: 'Practical functionality, maintainable code and considered foundations.',
  },
  {
    icon: Gauge,
    title: 'Built for what’s next.',
    text: 'Performance, usability and room to evolve as your needs change.',
  },
];

export function About() {
  return (
    <section id="about" className="section about-section" aria-labelledby="about-heading">
      <div className="container">
        <Reveal>
          <SectionLabel number="05">ABOUT MARIA JEELANI</SectionLabel>
        </Reveal>
        <div className="about-grid">
          <Reveal className="about-intro">
            <h2 id="about-heading">
              A digital solutions company
              <br />
              <span className="text-muted">for growing businesses.</span>
            </h2>
            <p>
              Maria Jeelani is an emerging digital solutions company. We help startups, SMEs and
              established businesses work more efficiently with websites, progressive web
              applications, custom business software and automation.
            </p>
            <p>
              Our belief is simple: technology should make real things better. That means starting
              with your business problem, keeping the solution practical, and building something
              your team can actually use and maintain.
            </p>
            <a href="#contact" className="text-link">
              Discuss your project <ArrowUpRight size={18} />
            </a>
            <div className="about-signature">
              <Monogram />
              <span>
                GOOD THINKING.
                <br />
                <strong>BETTER POSSIBILITIES.</strong>
              </span>
            </div>
          </Reveal>
          <div className="principles-grid">
            {principles.map(({ icon: Icon, title, text }, index) => (
              <Reveal key={title} delay={index * 0.06}>
                <article className="principle">
                  <Icon size={24} strokeWidth={1.5} />
                  <h3>{title}</h3>
                  <p>{text}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
        <Reveal className="future-card">
          <div className="future-symbol">
            <Monogram />
          </div>
          <div>
            <span>THE NEXT CHAPTER / PLANNED FUTURE SERVICES</span>
            <h3>
              Future logistics &amp; business services<span>.</span>
            </h3>
            <p>
              Logistics &amp; supply chain solutions and business &amp; administrative services are
              planned for the future. They are not operational yet.
            </p>
          </div>
          <div className="coming-soon">
            <span /> COMING SOON <ArrowUpRight size={17} />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
