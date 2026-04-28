'use client';

import { motion } from 'framer-motion';
import { HeroOrb } from './Orb';
import { heroStagger, fadeUp } from '@/lib/motion';

export function Hero() {
  return (
    <section
      id="top"
      className="relative isolate overflow-hidden pt-32 pb-24 sm:pt-40 sm:pb-32"
    >
      {/* Background grid */}
      <div className="pointer-events-none absolute inset-0 -z-10 bg-grid-faint bg-[size:64px_64px] opacity-50 mask-fade-b" />
      {/* Background glow */}
      <div className="pointer-events-none absolute -top-40 left-1/2 -z-10 h-[600px] w-[900px] -translate-x-1/2 rounded-full bg-accent-cyan/[0.06] blur-3xl" />
      <div className="pointer-events-none absolute top-1/3 right-0 -z-10 h-[400px] w-[400px] rounded-full bg-accent-violet/[0.08] blur-3xl" />

      <div className="container-tight">
        <motion.div
          initial="hidden"
          animate="visible"
          variants={heroStagger}
          className="grid items-center gap-16 lg:grid-cols-[1.1fr_1fr] lg:gap-12"
        >
          {/* Text column */}
          <div className="relative z-10 text-center lg:text-left">
            <motion.div variants={fadeUp} className="flex justify-center lg:justify-start">
              <span className="eyebrow">Digital agency · Portugal</span>
            </motion.div>

            <motion.h1
              variants={fadeUp}
              className="mt-6 text-display font-medium text-balance"
            >
              We build websites and digital systems for{' '}
              <span className="relative inline-block">
                <span className="relative z-10 bg-gradient-to-r from-accent-cyan to-accent-violet bg-clip-text text-transparent">
                  modern businesses
                </span>
                <span
                  aria-hidden
                  className="absolute -inset-x-2 inset-y-1 -z-0 bg-accent-cyan/[0.08] blur-2xl"
                />
              </span>
              .
            </motion.h1>

            <motion.p
              variants={fadeUp}
              className="mx-auto mt-6 max-w-xl text-pretty text-base text-ink-muted sm:text-lg lg:mx-0"
            >
              From websites to booking systems, dashboards and custom apps — we help
              businesses move faster online.
            </motion.p>

            <motion.div
              variants={fadeUp}
              className="mt-10 flex flex-col items-center gap-3 sm:flex-row sm:justify-center lg:justify-start"
            >
              <a href="#contact" className="btn-primary group">
                Start a project
                <svg
                  className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                  viewBox="0 0 16 16"
                  fill="none"
                  aria-hidden
                >
                  <path
                    d="M3 8h10M9 4l4 4-4 4"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </a>
              <a href="#services" className="btn-ghost">
                View services
              </a>
            </motion.div>

            {/* Tiny credibility row */}
            <motion.div
              variants={fadeUp}
              className="mt-12 flex items-center justify-center gap-8 text-xs font-mono uppercase tracking-widest text-ink-muted/70 lg:justify-start"
            >
              <span>Next.js</span>
              <span className="h-px w-8 bg-line" />
              <span>TypeScript</span>
              <span className="h-px w-8 bg-line" />
              <span>Tailwind</span>
            </motion.div>
          </div>

          {/* Orb column */}
          <div className="relative flex items-center justify-center">
            <HeroOrb />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
