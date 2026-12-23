import { Compass, MonitorSmartphone, Network, ShieldCheck, Workflow } from 'lucide-react';
import { Reveal, SectionLabel } from '@/components/ui/Reveal';

const reasons = [
  {
    icon: Compass,
    title: 'Custom-fit solutions',
    text: 'We scope around your actual process and customers — not around a template or a fixed package.',
  },
  {
    icon: Network,
    title: 'Scalable architecture',
    text: 'Foundations that stay maintainable as you add services, users and data, instead of needing a rebuild.',
  },
  {
    icon: MonitorSmartphone,
    title: 'Modern user experiences',
    text: 'Clear, fast interfaces on phones and desktops that customers and teams can use without training.',
  },
  {
    icon: Workflow,
    title: 'Business process efficiency',
    text: 'Repetitive manual work becomes a guided workflow, with approvals and reporting built in.',
  },
  {
    icon: ShieldCheck,
    title: 'Reliable engineering',
    text: 'Accessible, tested builds with honest communication about what is included — and what is not.',
  },
];

export function WhyChooseUs() {
  return (
    <section id="why-us" className="section why-section" aria-labelledby="why-heading">
      <div className="container why-grid">
        <Reveal className="why-intro">
          <SectionLabel number="03">WHY MARIA JEELANI</SectionLabel>
          <h2 id="why-heading">
            Built around
            <br />
            <span className="text-muted">business outcomes.</span>
          </h2>
          <p>
            Technology is only useful when it makes work clearer, faster or more reliable. That is
            the standard we design and build against on every project.
          </p>
        </Reveal>
        <div className="why-list">
          {reasons.map((reason, index) => (
            <Reveal key={reason.title} delay={index * 0.05}>
              <article className="why-item">
                <span className="why-icon">
                  <reason.icon size={22} strokeWidth={1.5} aria-hidden="true" />
                </span>
                <div>
                  <h3>{reason.title}</h3>
                  <p>{reason.text}</p>
                </div>
                <span className="why-index" aria-hidden="true">
                  0{index + 1}
                </span>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
