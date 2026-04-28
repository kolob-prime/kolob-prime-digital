'use client';

import { motion } from 'framer-motion';
import { fadeUp, stagger } from '@/lib/motion';

const tiers = [
  {
    name: 'Starter Website',
    price: '€750',
    description: 'Single-page or small site. Fast turnaround, clean design, ready to launch.',
    points: ['Up to 5 sections', 'Mobile-first', 'Basic SEO setup'],
  },
  {
    name: 'Business Website',
    price: '€1,500',
    description: 'Multi-page marketing site with CMS, blog and full content structure.',
    points: ['Up to 8 pages', 'CMS integration', 'Analytics + SEO'],
    featured: true,
  },
  {
    name: 'Digital Systems',
    price: '€2,500',
    description: 'Booking flows, dashboards, internal tools — software that runs your operations.',
    points: ['Auth + database', 'Custom workflows', 'Stripe / payments'],
  },
  {
    name: 'Custom Apps / MVP',
    price: '€4,000',
    description: 'Full product builds. From idea validation to a working app users can pay for.',
    points: ['Architecture review', 'Full-stack build', 'Deployment + ops'],
  },
];

export function Pricing() {
  return (
    <section
      id="pricing"
      className="relative bg-bg-section/50 py-24 sm:py-32 border-y border-line"
    >
      <div className="container-tight">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={stagger}
          className="mx-auto max-w-2xl text-center"
        >
          <motion.span variants={fadeUp} className="eyebrow">
            Pricing
          </motion.span>
          <motion.h2
            variants={fadeUp}
            className="mt-4 text-h1 font-medium text-balance"
          >
            Transparent starting points.
          </motion.h2>
          <motion.p variants={fadeUp} className="mt-4 text-ink-muted">
            Clear ranges, no surprise quotes. Final pricing depends on scope —
            we'll talk it through on the call.
          </motion.p>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          variants={stagger}
          className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-4"
        >
          {tiers.map((tier) => (
            <motion.div
              key={tier.name}
              variants={fadeUp}
              className={`group relative card-surface flex flex-col p-6 transition-all duration-300 hover:-translate-y-1 ${
                tier.featured
                  ? 'border-accent-cyan/30 bg-bg-section'
                  : 'hover:border-accent-cyan/25'
              }`}
            >
              {tier.featured && (
                <div className="pointer-events-none absolute inset-x-0 -top-px mx-auto h-px w-2/3 bg-gradient-to-r from-transparent via-accent-cyan to-transparent" />
              )}
              {tier.featured && (
                <div className="absolute right-4 top-4">
                  <span className="rounded-full border border-accent-cyan/30 bg-accent-cyan/10 px-2 py-0.5 font-mono text-[10px] uppercase tracking-widest text-accent-cyan">
                    Popular
                  </span>
                </div>
              )}

              <h3 className="text-base font-medium tracking-tight">{tier.name}</h3>

              <div className="mt-4 flex items-baseline gap-1">
                <span className="text-xs text-ink-muted">from</span>
                <span className="text-3xl font-medium tracking-tight">
                  {tier.price}
                </span>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-ink-muted">
                {tier.description}
              </p>

              <ul className="mt-6 space-y-2 border-t border-line pt-6">
                {tier.points.map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-2.5 text-sm text-ink-muted"
                  >
                    <svg
                      viewBox="0 0 16 16"
                      className="mt-0.5 h-3.5 w-3.5 flex-none text-accent-cyan"
                      fill="none"
                      aria-hidden
                    >
                      <path
                        d="m3 8 3.5 3.5L13 5"
                        stroke="currentColor"
                        strokeWidth="1.75"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              <a
                href="#contact"
                className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-accent-cyan transition-all hover:gap-2.5"
              >
                Discuss scope
                <span aria-hidden>→</span>
              </a>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
