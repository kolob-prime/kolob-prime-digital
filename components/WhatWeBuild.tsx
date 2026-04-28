'use client';

import type { ReactNode } from 'react';
import { motion } from 'framer-motion';
import { fadeUp } from '@/lib/motion';
import { Reveal } from '@/components/ui/Reveal';

const buildTypes = [
  {
    title: 'Marketing Websites',
    description:
      'Brand sites and landing pages that load fast, convert visitors, and look unmistakably premium. Built for SEO, optimised for conversion.',
    stack: 'Next.js · Tailwind · Framer Motion',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5" aria-hidden>
        <rect x="3" y="4" width="18" height="14" rx="2" stroke="currentColor" strokeWidth="1.5" />
        <path d="M3 8h18M7 12h6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    title: 'Booking & Reservation Systems',
    description:
      'End-to-end flows for tours, venues, and services — calendar, payments, confirmations, admin panel. Replace spreadsheets with software.',
    stack: 'Next.js · Stripe · Postgres · Resend',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5" aria-hidden>
        <rect x="3" y="4" width="18" height="18" rx="2" stroke="currentColor" strokeWidth="1.5" />
        <path d="M3 10h18M8 2v4M16 2v4M7 14h4M13 14h4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    title: 'Internal Tools & Dashboards',
    description:
      'Custom admin panels and dashboards that replace manual work and disconnected tools. One source of truth for your team.',
    stack: 'React · TypeScript · Postgres · Auth.js',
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
    title: 'Custom Apps & MVPs',
    description:
      'From idea to launched product in weeks, not months. We build the V1 you actually need to ship — and iterate from there.',
    stack: 'Next.js · React Native · Stripe · OpenAI',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5" aria-hidden>
        <rect x="6" y="2" width="12" height="20" rx="2.5" stroke="currentColor" strokeWidth="1.5" />
        <path d="M10 18h4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    ),
  },
];

export function WhatWeBuild() {
  return (
    <section id="what-we-build" className="relative py-24 sm:py-32">
      <div className="container-tight">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="eyebrow justify-center">/02</span>
          <h2 className="mt-4 text-h1 font-medium text-balance">What we build.</h2>
          <p className="mt-4 text-pretty text-ink-muted">
            Digital products for businesses that need them to actually work — fast, polished, built to last.
          </p>
        </Reveal>

        <div className="mt-16 grid gap-4 sm:grid-cols-2">
          {buildTypes.map((item, i) => (
            <motion.div
              key={item.title}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.12 }}
              variants={fadeUp}
              transition={{ delay: i * 0.1 }}
            >
              <BuildCard {...item} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function BuildCard({
  title,
  description,
  stack,
  icon,
}: {
  title: string;
  description: string;
  stack: string;
  icon: ReactNode;
}) {
  return (
    <div className="group relative h-full">
      <div className="pointer-events-none absolute -inset-px rounded-2xl bg-gradient-to-br from-accent-cyan/0 via-accent-cyan/0 to-accent-violet/0 opacity-0 blur-md transition-all duration-500 group-hover:from-accent-cyan/20 group-hover:to-accent-violet/20 group-hover:opacity-100" />

      <div className="card-surface relative flex h-full flex-col p-8 transition-all duration-300 ease-out group-hover:-translate-y-1 group-hover:border-accent-cyan/25">
        <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-line bg-bg/60 text-accent-cyan transition-colors group-hover:border-accent-cyan/30 group-hover:bg-accent-cyan/5">
          {icon}
        </div>

        <h3 className="mt-6 text-lg font-medium tracking-tight">{title}</h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-ink-muted">{description}</p>

        <p className="mt-6 border-t border-line pt-4 font-mono text-[10px] uppercase tracking-widest text-ink-muted/50">
          {stack}
        </p>

        <div className="absolute bottom-0 right-0 h-px w-12 bg-gradient-to-l from-accent-cyan/40 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
        <div className="absolute bottom-0 right-0 h-12 w-px bg-gradient-to-t from-accent-cyan/40 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
      </div>
    </div>
  );
}
