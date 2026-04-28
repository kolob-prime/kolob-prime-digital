'use client';

import { motion } from 'framer-motion';
import { fadeUp, stagger } from '@/lib/motion';

const services = [
  {
    title: 'Websites',
    description:
      'Fast, conversion-focused marketing sites and landing pages. Built clean from the ground up — no bloat.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5" aria-hidden>
        <rect x="3" y="4" width="18" height="14" rx="2" stroke="currentColor" strokeWidth="1.5" />
        <path d="M3 8h18M7 12h6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    title: 'Digital Systems',
    description:
      'Booking flows, internal tools, dashboards. Software that replaces spreadsheets and saves hours every week.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5" aria-hidden>
        <rect x="3" y="3" width="7" height="7" rx="1.5" stroke="currentColor" strokeWidth="1.5" />
        <rect x="14" y="3" width="7" height="7" rx="1.5" stroke="currentColor" strokeWidth="1.5" />
        <rect x="3" y="14" width="7" height="7" rx="1.5" stroke="currentColor" strokeWidth="1.5" />
        <rect x="14" y="14" width="7" height="7" rx="1.5" stroke="currentColor" strokeWidth="1.5" />
      </svg>
    ),
  },
  {
    title: 'Custom Apps',
    description:
      'MVPs and full products. From idea to working app, with a stack that scales when your business does.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5" aria-hidden>
        <rect x="6" y="2" width="12" height="20" rx="2.5" stroke="currentColor" strokeWidth="1.5" />
        <path d="M10 18h4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    title: 'Automation & Payments',
    description:
      'Stripe, webhooks, integrations and workflow automation. Less manual work, more business running itself.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5" aria-hidden>
        <path
          d="M13 3 4 14h7l-1 7 9-11h-7l1-7Z"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
];

export function Services() {
  return (
    <section
      id="services"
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
            What we do
          </motion.span>
          <motion.h2
            variants={fadeUp}
            className="mt-4 text-h1 font-medium text-balance"
          >
            Services built for businesses that need to move.
          </motion.h2>
          <motion.p variants={fadeUp} className="mt-4 text-ink-muted">
            Four focused offerings. No bloated retainers. Pick what fits.
          </motion.p>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          variants={stagger}
          className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-4"
        >
          {services.map((s, i) => (
            <motion.div key={s.title} variants={fadeUp}>
              <ServiceCard {...s} index={i} />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

function ServiceCard({
  title,
  description,
  icon,
  index,
}: {
  title: string;
  description: string;
  icon: React.ReactNode;
  index: number;
}) {
  return (
    <div className="group relative h-full">
      {/* glow on hover */}
      <div className="pointer-events-none absolute -inset-px rounded-2xl bg-gradient-to-br from-accent-cyan/0 via-accent-cyan/0 to-accent-violet/0 opacity-0 blur-md transition-all duration-500 group-hover:from-accent-cyan/20 group-hover:to-accent-violet/20 group-hover:opacity-100" />

      <div className="card-surface relative h-full p-6 transition-all duration-300 ease-out group-hover:-translate-y-1 group-hover:border-accent-cyan/25">
        {/* index */}
        <div className="font-mono text-[11px] uppercase tracking-widest text-ink-muted/70">
          0{index + 1}
        </div>

        {/* icon */}
        <div className="mt-6 inline-flex h-10 w-10 items-center justify-center rounded-lg border border-line bg-bg/60 text-accent-cyan transition-colors group-hover:border-accent-cyan/30 group-hover:bg-accent-cyan/5">
          {icon}
        </div>

        <h3 className="mt-5 text-lg font-medium tracking-tight">{title}</h3>
        <p className="mt-2 text-sm leading-relaxed text-ink-muted">{description}</p>

        {/* corner accent */}
        <div className="absolute bottom-0 right-0 h-px w-12 bg-gradient-to-l from-accent-cyan/40 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
        <div className="absolute bottom-0 right-0 h-12 w-px bg-gradient-to-t from-accent-cyan/40 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
      </div>
    </div>
  );
}
