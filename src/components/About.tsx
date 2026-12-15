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
          <SectionLabel number="04">WHY MARIA JEELANI</SectionLabel>
        </Reveal>
        <div className="about-grid">
          <Reveal className="about-intro">
            <h2 id="about-heading">
              Ambitious by nature.
              <br />
              <span className="text-muted">Intentional by design.</span>
            </h2>
            <p>
              We’re Maria Jeelani, an emerging digital solutions company with a simple belief:
              technology should make real things better.
            </p>
            <p>
              MJ Digital is where thoughtful design meets practical engineering. We create digital
              experiences and business tools that are useful, distinctive and built to last.
            </p>
            <a href="#contact" className="text-link">
              Let’s make something meaningful <ArrowUpRight size={18} />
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
            <span>THE NEXT CHAPTER / FUTURE DIVISION</span>
            <h3>
              MJ Logistics<span>.</span>
            </h3>
            <p>A new direction, thoughtfully in the making.</p>
          </div>
          <div className="coming-soon">
            <span /> COMING SOON <ArrowUpRight size={17} />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
