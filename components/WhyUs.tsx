'use client';

import { motion } from 'framer-motion';
import { fadeUp, stagger } from '@/lib/motion';

const points = [
  {
    title: 'Fast execution',
    desc: 'Most sites ship in 1–3 weeks. Systems and apps move in tight, predictable cycles.',
  },
  {
    title: 'Real-world experience',
    desc: 'Built shipping platforms — not slide decks. The code runs in production.',
  },
  {
    title: 'Direct communication',
    desc: 'Talk to the people building it. No account managers, no hand-offs.',
  },
  {
    title: 'Built for real businesses',
    desc: 'Tools that solve actual problems — bookings, payments, ops, growth.',
  },
];

export function WhyUs() {
  return (
    <section id="why" className="relative py-24 sm:py-32">
      <div className="container-tight">
        <div className="grid gap-16 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
          {/* Left: heading + lead */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={stagger}
          >
            <motion.span variants={fadeUp} className="eyebrow">
              Why us
            </motion.span>
            <motion.h2
              variants={fadeUp}
              className="mt-4 text-h1 font-medium text-balance"
            >
              We don't just build websites — we build systems that help
              businesses run better.
            </motion.h2>
            <motion.p
              variants={fadeUp}
              className="mt-6 max-w-md text-pretty text-ink-muted"
            >
              Our work helps teams save time, win more clients and stop fighting
              their own tooling. Everything we ship is something we'd want to use
              ourselves.
            </motion.p>

            <motion.div
              variants={fadeUp}
              className="mt-10 inline-flex items-center gap-3 rounded-full border border-line bg-bg-section/60 px-4 py-2"
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inset-0 animate-ping rounded-full bg-accent-cyan/60" />
                <span className="relative h-2 w-2 rounded-full bg-accent-cyan" />
              </span>
              <span className="font-mono text-xs uppercase tracking-widest text-ink-muted">
                Currently taking new projects
              </span>
            </motion.div>
          </motion.div>

          {/* Right: points */}
          <motion.ul
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={stagger}
            className="grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2"
          >
            {points.map((p, i) => (
              <motion.li
                key={p.title}
                variants={fadeUp}
                className="group relative bg-bg p-6 transition-colors hover:bg-bg-section"
              >
                <div className="font-mono text-[11px] uppercase tracking-widest text-ink-muted/70">
                  / 0{i + 1}
                </div>
                <h3 className="mt-4 flex items-center gap-2 text-base font-medium tracking-tight">
                  <span className="h-1 w-1 rounded-full bg-accent-cyan shadow-[0_0_8px_rgba(0,229,255,0.8)]" />
                  {p.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                  {p.desc}
                </p>
              </motion.li>
            ))}
          </motion.ul>
        </div>
      </div>
    </section>
  );
}
