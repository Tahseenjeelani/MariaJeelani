'use client';

import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, ArrowUpRight, Check } from 'lucide-react';
import { Reveal, SectionLabel } from '@/components/ui/Reveal';

const steps = [
  {
    title: 'Discover',
    subtitle: 'Better questions. Better beginnings.',
    description:
      'We start by listening. Your business, your people and the problem worth solving come before any technology decision.',
    details: ['Understand your business', 'Define the real problem', 'Align on what matters'],
  },
  {
    title: 'Strategize',
    subtitle: 'Clarity before complexity.',
    description:
      'We turn what we learn into a practical roadmap. Scope, priorities and sensible milestones keep the work focused on outcomes.',
    details: ['Map the requirements', 'Prioritize the essentials', 'Agree on a clear direction'],
  },
  {
    title: 'Design',
    subtitle: 'Make the useful beautiful.',
    description:
      'We explore thoughtful interfaces and purposeful interactions. Every design choice should make the experience clearer, easier or more meaningful.',
    details: ['Explore visual directions', 'Prototype key journeys', 'Refine with feedback'],
  },
  {
    title: 'Engineer',
    subtitle: 'Good design deserves good engineering.',
    description:
      'We build with maintainability, accessibility and performance in mind. The right tools serve the problem, not the other way around.',
    details: ['Build reusable foundations', 'Connect practical workflows', 'Test what matters'],
  },
  {
    title: 'Launch',
    subtitle: 'A considered start, not a finish line.',
    description:
      'We prepare the product for real use, check the details and make sure the handover is as considered as the experience itself.',
    details: ['Verify key journeys', 'Prepare the deployment', 'Support a clear handover'],
  },
  {
    title: 'Evolve',
    subtitle: 'Make the next version better.',
    description:
      'A useful digital product grows with its users. We look at feedback and real requirements to decide what should come next.',
    details: [
      'Review practical feedback',
      'Identify useful improvements',
      'Plan the next iteration',
    ],
  },
];

export function Approach() {
  const [active, setActive] = useState(0);
  return (
    <section id="approach" className="section approach-section" aria-labelledby="approach-heading">
      <div className="container">
        <Reveal>
          <SectionLabel number="04">OUR APPROACH</SectionLabel>
        </Reveal>
        <Reveal className="section-heading">
          <div>
            <h2 id="approach-heading">
              How we work,
              <br />
              <span className="text-muted">from idea to launch.</span>
            </h2>
          </div>
          <div className="section-heading-aside">
            <p>
              A clear six-step process. Business first, technology second — so you always know what
              is happening and why.
            </p>
          </div>
        </Reveal>
        <div className="approach-grid">
          <Reveal className="approach-steps">
            <div className="approach-step-list" role="group" aria-label="Explore our process">
              {steps.map((step, index) => (
                <button
                  type="button"
                  key={step.title}
                  className={active === index ? 'active' : ''}
                  onClick={() => setActive(index)}
                  aria-pressed={active === index}
                >
                  <span>0{index + 1}</span>
                  {step.title}
                  {active === index ? <ArrowUpRight size={19} /> : <ArrowRight size={17} />}
                </button>
              ))}
            </div>
          </Reveal>
          <Reveal className="approach-detail">
            <AnimatePresence mode="wait">
              <motion.div
                key={active}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.22 }}
              >
                <div className="approach-detail-top">
                  <span>
                    STEP 0{active + 1} — {steps[active].title.toUpperCase()}
                  </span>
                  <span className="approach-spark" aria-hidden="true">
                    ✳
                  </span>
                </div>
                <h3>{steps[active].subtitle}</h3>
                <p>{steps[active].description}</p>
                <ul>
                  {steps[active].details.map((detail) => (
                    <li key={detail}>
                      <Check size={16} />
                      {detail}
                    </li>
                  ))}
                </ul>
                <div className="approach-progress">
                  {steps.map((step, index) => (
                    <button
                      type="button"
                      key={step.title}
                      aria-label={`Show ${step.title} step`}
                      className={index <= active ? 'active' : ''}
                      onClick={() => setActive(index)}
                    />
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
