'use client';

import { motion } from 'framer-motion';
import { fadeUp, stagger } from '@/lib/motion';

export function FinalCTA() {
  return (
    <section id="contact" className="relative py-24 sm:py-32">
      <div className="container-tight">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={stagger}
          className="relative overflow-hidden rounded-3xl border border-line bg-bg-section p-10 text-center sm:p-16"
        >
          {/* Decorative grid */}
          <div className="pointer-events-none absolute inset-0 bg-grid-faint bg-[size:48px_48px] opacity-40 mask-fade-b" />
          {/* Cyan glow */}
          <div className="pointer-events-none absolute -top-32 left-1/2 h-72 w-[600px] -translate-x-1/2 rounded-full bg-accent-cyan/[0.12] blur-3xl" />
          {/* Violet glow */}
          <div className="pointer-events-none absolute -bottom-32 right-0 h-72 w-72 rounded-full bg-accent-violet/[0.15] blur-3xl" />

          <motion.span variants={fadeUp} className="eyebrow justify-center">
            Let's build
          </motion.span>

          <motion.h2
            variants={fadeUp}
            className="relative mx-auto mt-6 max-w-3xl text-display font-medium text-balance"
          >
            Ready to build something that{' '}
            <span className="bg-gradient-to-r from-accent-cyan via-accent-cyan to-accent-violet bg-clip-text text-transparent">
              actually works
            </span>
            ?
          </motion.h2>

          <motion.p
            variants={fadeUp}
            className="relative mx-auto mt-6 max-w-lg text-pretty text-ink-muted"
          >
            Tell us what you're trying to ship. We'll come back within a day with
            a clear path forward — no fluff, no upsell.
          </motion.p>

          <motion.div
            variants={fadeUp}
            className="relative mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row"
          >
            <a
              href="mailto:hello@kolobprime.digital"
              className="btn-primary group"
            >
              Book a free call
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
            <a href="mailto:hello@kolobprime.digital" className="btn-ghost">
              hello@kolobprime.digital
            </a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
