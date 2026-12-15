'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowDown, ArrowRight, ArrowUpRight, MoveUpRight, Sparkles } from 'lucide-react';
import { Sculpture } from '@/components/Sculpture';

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
    <section className="hero" aria-labelledby="hero-heading">
      <div className="hero-grid" aria-hidden="true" />
      <div className="container hero-inner">
        <div className="hero-copy">
          <motion.div
            className="eyebrow hero-eyebrow"
            initial={reduced ? false : { opacity: 1, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="status-dot" /> IDEAS WITHOUT LIMITS.{' '}
            <span className="eyebrow-muted">DIGITAL BY DESIGN.</span>
          </motion.div>
          <motion.h1
            id="hero-heading"
            initial={reduced ? false : { opacity: 1, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          >
            Beyond the
            <br />
            ordinary<span className="hero-period">.</span>
            <br />
            <span className="hero-gradient">
              Built for the
              <br />
              extraordinary.
            </span>
          </motion.h1>
          <motion.p
            className="hero-description"
            initial={reduced ? false : { opacity: 1, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            We transform ambitious ideas into beautiful digital experiences, progressive web
            applications and powerful business solutions.
          </motion.p>
          <motion.div
            className="hero-actions"
            initial={reduced ? false : { opacity: 1, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
          >
            <Link href="#work" className="button button-primary">
              Explore our work <ArrowUpRight size={19} />
            </Link>
            <Link href="#contact" className="button button-text">
              Start a project <ArrowRight size={18} />
            </Link>
          </motion.div>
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
            <span>MJ / 001</span>
            <span>FORM MEETS FUNCTION.</span>
          </div>
          <div className="sculpture-stage">
            <Image
              className={`sculpture-image ${ready ? 'sculpture-hidden' : ''}`}
              src="/images/hero-sculpture.webp"
              alt="An original intertwined chrome sculpture with violet and icy blue reflections"
              width={1024}
              height={1024}
              priority
              sizes="(max-width: 767px) 92vw, 52vw"
            />
            {canRender && interactive && (
              <Sculpture
                active={interactive}
                onReady={() => setReady(true)}
                onUnavailable={() => {
                  setReady(false);
                  setInteractive(false);
                  setCanRender(false);
                }}
              />
            )}
          </div>
          <div className="visual-caption">
            <span className="caption-line" />
            <span>
              IMAGINATION.
              <br />
              <strong>ENGINEERED.</strong>
            </span>
          </div>
          {canRender ? (
            <button
              type="button"
              className="sculpture-toggle"
              onClick={() => {
                setInteractive(!interactive);
                if (interactive) setReady(false);
              }}
              aria-pressed={interactive}
              title="Toggle interactive 3D sculpture"
            >
              <Sparkles size={15} strokeWidth={1.5} />
              <span>{interactive ? 'BACK TO ART' : 'EXPLORE IN 3D'}</span>
              <MoveUpRight size={13} />
            </button>
          ) : (
            <span
              className="sculpture-toggle"
              title="Static artwork is shown for reduced-motion or mobile devices"
            >
              <Sparkles size={15} strokeWidth={1.5} />
              <span>STATIC PREVIEW</span>
            </span>
          )}
        </motion.div>
      </div>
      <div className="container hero-bottom">
        <a href="#work" className="scroll-cue">
          <span>
            <ArrowDown size={15} />
          </span>
          SCROLL TO EXPLORE
        </a>
        <p>
          THOUGHTFULLY DESIGNED. <span>INTENTIONALLY BUILT.</span>
        </p>
        <span className="hero-index">01 — 06</span>
      </div>
    </section>
  );
}
