import Link from 'next/link';
import { ArrowUpRight, BadgeCheck, Compass, Eye, Focus, Gauge, ScanLine } from 'lucide-react';
import { Reveal, SectionLabel } from '@/components/ui/Reveal';
import { Monogram } from '@/components/ui/Logo';

const principles = [
  {
    icon: Focus,
    title: 'Business-first thinking',
    text: 'We start with what your business needs, not what is trending.',
  },
  {
    icon: ScanLine,
    title: 'Thoughtful by design',
    text: 'Every detail earns its place. Every interaction has a purpose.',
  },
  {
    icon: BadgeCheck,
    title: 'Reliable engineering',
    text: 'Practical functionality, maintainable code and considered foundations.',
  },
  {
    icon: Gauge,
    title: 'Built for what’s next',
    text: 'Performance, usability and room to evolve as your needs change.',
  },
];

export function About() {
  return (
    <>
      <section className="section about-section" aria-labelledby="about-heading">
        <div className="container">
          <div className="about-grid">
            <Reveal className="about-intro">
              <SectionLabel number="01">WHO WE ARE</SectionLabel>
              <h2 id="about-heading">
                An emerging digital solutions company,
                <br />
                <span className="text-muted">built to be useful.</span>
              </h2>
              <p>
                Maria Jeelani (MJ Digital) helps startups, SMEs and established businesses work more
                efficiently with websites, progressive web applications, custom business software
                and automation.
              </p>
              <p>
                We are a multidisciplinary team practice: business analysis, design and engineering
                under one roof, working from a simple belief — technology should make real things
                better. That means starting with your business problem, keeping the solution
                practical, and building something your team can actually use and maintain.
              </p>
              <p>
                We are deliberately honest about scale. We do not inflate credentials or invent a
                track record; instead we show working demonstrations, agree scope in writing, and
                let the quality of the work speak for itself.
              </p>
              <Link href="/start-project" className="text-link">
                Discuss your project <ArrowUpRight size={18} aria-hidden="true" />
              </Link>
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
                    <Icon size={24} strokeWidth={1.5} aria-hidden="true" />
                    <h3>{title}</h3>
                    <p>{text}</p>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section vision-section" aria-labelledby="vision-heading">
        <div className="container">
          <Reveal className="section-heading">
            <div>
              <SectionLabel number="02">VISION &amp; MISSION</SectionLabel>
              <h2 id="vision-heading">
                Why we exist,
                <br />
                <span className="text-muted">in two statements.</span>
              </h2>
            </div>
          </Reveal>
          <div className="vision-grid">
            <Reveal>
              <article className="vision-card">
                <span className="solution-icon" aria-hidden="true">
                  <Eye size={22} strokeWidth={1.5} />
                </span>
                <h3>Our vision</h3>
                <p>
                  A practical digital partner for growing businesses — one that turns operational
                  frustration into clear, maintainable systems, and earns trust through useful work
                  rather than inflated claims.
                </p>
              </article>
            </Reveal>
            <Reveal delay={0.08}>
              <article className="vision-card">
                <span className="solution-icon" aria-hidden="true">
                  <Compass size={22} strokeWidth={1.5} />
                </span>
                <h3>Our mission</h3>
                <p>
                  To design and build websites, web applications and automation that streamline
                  operations, reduce repetitive work and help businesses grow — scoped honestly,
                  delivered carefully, and explained in plain language.
                </p>
              </article>
            </Reveal>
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
                Logistics &amp; supply chain solutions and business &amp; administrative services
                are planned for the future. They are not operational yet, and are always labelled
                Coming Soon.
              </p>
            </div>
            <div className="coming-soon">
              <span aria-hidden="true" /> COMING SOON <ArrowUpRight size={17} aria-hidden="true" />
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
