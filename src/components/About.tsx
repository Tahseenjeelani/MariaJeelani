import Link from 'next/link';
import { ArrowUpRight, BadgeCheck, Compass, Eye, Focus, Gauge, ScanLine } from 'lucide-react';
import { Reveal, SectionLabel } from '@/components/ui/Reveal';
import { BrandMark } from '@/components/ui/Logo';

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
              <SectionLabel number="01">COMPANY INTRODUCTION</SectionLabel>
              <h2 id="about-heading">
                A multidisciplinary business solutions company,
                <br />
                <span className="text-muted">built around real needs.</span>
              </h2>
              <p>
                JMT Core is a parent company for business and technology solutions. Its current
                digital capabilities include websites, progressive web applications, custom
                software and business process automation for startups, SMEs and established
                organisations.
              </p>
              <p>
                We bring business analysis, design and engineering together under one practical
                approach: understand the operational problem, choose the simplest suitable solution,
                and build something your team can use and maintain.
              </p>
              <p>
                We are deliberately honest about scope and scale. We do not invent company history,
                clients or results; we show working demonstrations, agree requirements clearly, and
                distinguish available services from planned expansion.
              </p>
              <Link href="/start-project" className="text-link">
                Discuss your project <ArrowUpRight size={18} aria-hidden="true" />
              </Link>
              <div className="about-signature">
                <BrandMark />
                <span>
                  INNOVATE. SOLVE.
                  <br />
                  <strong>GROW WITH PURPOSE.</strong>
                </span>
              </div>
            </Reveal>
            <div className="principles-column">
              <SectionLabel number="02">CORE VALUES</SectionLabel>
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
        </div>
      </section>

      <section className="section vision-section" aria-labelledby="vision-heading">
        <div className="container">
          <Reveal className="section-heading">
            <div>
              <SectionLabel number="03">VISION &amp; MISSION</SectionLabel>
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
                  To be a trusted multidisciplinary business and technology partner — connecting
                  digital innovation with operational clarity, and helping organisations build
                  reliable systems for the long term.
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
                  To design and build websites, web applications, custom software and automation
                  that streamline operations and reduce repetitive work — scoped honestly, delivered
                  carefully and explained in plain language.
                </p>
              </article>
            </Reveal>
          </div>

          <Reveal className="future-card">
            <div className="future-symbol">
              <BrandMark />
            </div>
            <div>
              <span>THE NEXT CHAPTER / PLANNED FUTURE SERVICES</span>
              <h3>
                Future business &amp; operational solutions<span>.</span>
              </h3>
              <p>
                Logistics Technology, Supply Chain Solutions, Business Administration Solutions and
                Operational Management Systems are planned for the future. They are not operational
                yet, and are always labelled Coming Soon.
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
