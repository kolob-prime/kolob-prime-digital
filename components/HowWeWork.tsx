'use client';

import { motion } from 'framer-motion';
import { fadeUp, stagger } from '@/lib/motion';
import { Reveal } from '@/components/ui/Reveal';

const steps = [
  {
    number: '01',
    title: 'Discovery',
    description:
      'We start with a free 30-minute call to understand your business, goals, and constraints. You leave with a clear proposal: scope, timeline, and a fixed price for the work.',
  },
  {
    number: '02',
    title: 'Build',
    description:
      'We design and develop in tight iterations, sharing progress every few days. You see and shape the work as it grows — no black boxes, no last-minute surprises.',
  },
  {
    number: '03',
    title: 'Launch & Beyond',
    description:
      'We ship, we measure, we iterate. Most clients stay on a light retainer so the product keeps evolving with their business.',
  },
];

export function HowWeWork() {
  return (
    <section id="how-we-work" className="relative py-24 sm:py-32">
      <div className="container-tight">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="eyebrow justify-center">/04</span>
          <h2 className="mt-4 text-h1 font-medium text-balance">How we work.</h2>
          <p className="mt-4 text-pretty text-ink-muted">
            A simple three-step process. No surprises, no scope creep, no jargon — just clear collaboration from
            first call to launch and beyond.
          </p>
        </Reveal>

        <motion.ul
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          variants={stagger}
          className="mt-16 grid list-none gap-10 md:grid-cols-3"
        >
          {steps.map((step, index) => (
            <motion.li
              key={step.number}
              variants={fadeUp}
              transition={{ delay: index * 0.08 }}
              className="relative text-center md:text-left"
            >
              <span className="font-mono text-5xl font-medium tracking-tight text-accent-cyan/40 tabular-nums">
                {step.number}
              </span>
              <h3 className="mt-3 text-xl font-medium tracking-tight">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-muted">{step.description}</p>
            </motion.li>
          ))}
        </motion.ul>

        <Reveal className="mt-14 flex justify-center">
          <a href="#contact" className="btn-primary group">
            Start a conversation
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
        </Reveal>
      </div>
    </section>
  );
}
