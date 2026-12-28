'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowDown, ArrowRight, ArrowUpRight, MoveUpRight, Sparkles } from 'lucide-react';
import { Sculpture } from '@/components/Sculpture';
import { site } from '@/lib/site';

export function Hero() {
  const reduced = useReducedMotion();
  const [interactive, setInteractive] = useState(false);
  const [ready, setReady] = useState(false);
  const [canRender, setCanRender] = useState(false);
  const visualRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setCanRender(
      window.matchMedia('(min-width: 768px)').matches &&
        !window.matchMedia('(prefers-reduced-motion: reduce)').matches,
    );
  }, []);

  function onMove(event: React.PointerEvent<HTMLDivElement>) {
    if (reduced || event.pointerType !== 'mouse') return;
    const rect = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty(
      '--mx',
      `${((event.clientX - rect.left) / rect.width - 0.5) * 13}px`,
    );
    event.currentTarget.style.setProperty(
      '--my',
      `${((event.clientY - rect.top) / rect.height - 0.5) * 13}px`,
    );
  }

  return (
    <section className="hero" id="home" aria-labelledby="hero-heading">
      <div className="hero-grid" aria-hidden="true" />
      <div className="container hero-inner">
        <div className="hero-copy">
          <motion.p
            className="eyebrow hero-eyebrow"
            initial={reduced ? false : { opacity: 1, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="status-dot" aria-hidden="true" />
            JMT CORE · BUSINESS &amp; TECHNOLOGY SOLUTIONS
          </motion.p>
          <motion.h1
            id="hero-heading"
            initial={reduced ? false : { opacity: 1, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          >
            Digital Solutions.
            <br />
            <span className="hero-gradient">
              Real Business
              <br />
              Impact<span className="hero-period">.</span>
            </span>
          </motion.h1>
          <motion.p
            className="hero-description"
            initial={reduced ? false : { opacity: 1, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            JMT Core is a multidisciplinary business and technology solutions company. We build
            websites, progressive web applications and custom business software that streamline
            operations, automate workflows and help businesses grow.
          </motion.p>
          <motion.div
            className="hero-actions"
            initial={reduced ? false : { opacity: 1, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
          >
            <Link href="/services" className="button button-primary">
              Explore Services <ArrowUpRight size={19} aria-hidden="true" />
            </Link>
            <Link href="/portfolio" className="button button-outline hero-secondary">
              View Portfolio <ArrowRight size={18} aria-hidden="true" />
            </Link>
          </motion.div>
          <motion.p
            className="hero-audience"
            initial={reduced ? false : { opacity: 1 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.45 }}
          >
            Tell us the problem you need to solve — we’ll recommend the simplest practical way to
            build it.
          </motion.p>
        </div>

        <motion.div
          className={`hero-visual ${interactive ? 'is-interactive' : ''}`}
          ref={visualRef}
          onPointerMove={onMove}
          onPointerLeave={() => {
            visualRef.current?.style.setProperty('--mx', '0px');
            visualRef.current?.style.setProperty('--my', '0px');
          }}
          initial={reduced ? false : { opacity: 1, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, delay: 0.15 }}
        >
          <div className="visual-glow" aria-hidden="true" />
          <div className="orbit orbit-one" aria-hidden="true" />
          <div className="orbit orbit-two" aria-hidden="true" />
          <div className="visual-cross cross-one" aria-hidden="true">
            +
          </div>
          <div className="visual-cross cross-two" aria-hidden="true">
            +
          </div>
          <div className="visual-cross cross-three" aria-hidden="true">
            +
          </div>
          <div className="visual-coordinate" aria-hidden="true">
            <span>JMT / 001</span>
            <span>FORM MEETS FUNCTION.</span>
          </div>
          <div className="sculpture-stage">
            {!interactive && (
              <span className="brand-hero-lockup">
                <Image
                  className="brand-hero-logo"
                  src={site.logo}
                  alt={site.logoAlt}
                  width={999}
                  height={423}
                  priority
                  sizes="(max-width: 767px) 92vw, 52vw"
                />
              </span>
            )}
            {interactive && !ready && (
              <Image
                className="sculpture-image"
                src="/images/hero-sculpture.webp"
                alt=""
                width={1024}
                height={1024}
                sizes="(max-width: 767px) 92vw, 52vw"
              />
            )}
            {canRender && interactive && (
              <Sculpture
                active={interactive && ready}
                onReady={() => setReady(true)}
                onUnavailable={() => {
                  setReady(false);
                  setInteractive(false);
                  setCanRender(false);
                }}
              />
            )}
          </div>
          <div className="visual-caption" aria-hidden="true">
            <span className="caption-line" />
            <span>
              INNOVATE.
              <br />
              <strong>SOLVE. GROW.</strong>
            </span>
          </div>
          {canRender ? (
            <button
              type="button"
              className="sculpture-toggle"
              onClick={() => {
                setReady(false);
                setInteractive(!interactive);
              }}
              aria-pressed={interactive}
              title={interactive ? 'Return to the JMT Core brand' : 'Explore the optional 3D artwork'}
            >
              <Sparkles size={15} strokeWidth={1.5} aria-hidden="true" />
              <span>
                {interactive ? (ready ? 'BACK TO BRAND' : 'LOADING 3D…') : 'EXPLORE IN 3D'}
              </span>
              <MoveUpRight size={13} aria-hidden="true" />
            </button>
          ) : (
            <span
              className="sculpture-toggle"
              title="The static JMT Core lockup is shown for reduced-motion or mobile devices"
            >
              <Sparkles size={15} strokeWidth={1.5} aria-hidden="true" />
              <span>STATIC BRAND PREVIEW</span>
            </span>
          )}
        </motion.div>
      </div>
      <div className="container hero-bottom">
        <a href="#services" className="scroll-cue">
          <span>
            <ArrowDown size={15} aria-hidden="true" />
          </span>
          SCROLL TO OUR SERVICES
        </a>
        <p>
          WEBSITES. <span>PWAs. CUSTOM SOFTWARE. AUTOMATION.</span>
        </p>
        <span className="hero-index" aria-hidden="true">
          01 — 06
        </span>
      </div>
    </section>
  );
}
