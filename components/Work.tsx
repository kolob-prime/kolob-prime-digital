'use client';

import { motion } from 'framer-motion';
import { fadeUp, stagger } from '@/lib/motion';

const projects = [
  {
    title: 'The Swithas Band',
    category: 'Website',
    description:
      'Performance-first artist site with tour dates, media and a streamlined booking inquiry flow.',
    palette: { from: '#00E5FF', to: '#0EA5E9' },
    pattern: 'waves',
  },
  {
    title: 'Internal Band Management System',
    category: 'Digital System',
    description:
      'Custom dashboard for scheduling, contracts, payouts and team communication. Replaced 4 separate tools.',
    palette: { from: '#7C3AED', to: '#3B82F6' },
    pattern: 'grid',
  },
  {
    title: 'My Golden Wedding',
    category: 'Custom App',
    description:
      'End-to-end booking and vendor coordination platform with payments, calendars and client portal.',
    palette: { from: '#22D3EE', to: '#7C3AED' },
    pattern: 'orb',
  },
] as const;

export function Work() {
  return (
    <section id="work" className="relative py-24 sm:py-32">
      <div className="container-tight">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={stagger}
          className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end"
        >
          <div className="max-w-xl">
            <motion.span variants={fadeUp} className="eyebrow">
              Selected work
            </motion.span>
            <motion.h2
              variants={fadeUp}
              className="mt-4 text-h1 font-medium text-balance"
            >
              Real projects shipped for real businesses.
            </motion.h2>
          </div>
          <motion.p
            variants={fadeUp}
            className="max-w-sm text-sm text-ink-muted"
          >
            A few highlights from recent work — websites, internal tools and full
            platforms.
          </motion.p>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          variants={stagger}
          className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-3"
        >
          {projects.map((p) => (
            <motion.article
              key={p.title}
              variants={fadeUp}
              className="group relative"
            >
              <div className="card-surface relative overflow-hidden transition-all duration-500 hover:border-accent-cyan/30 hover:shadow-glow-soft">
                {/* Visual */}
                <div className="relative aspect-[4/3] overflow-hidden border-b border-line bg-bg">
                  <ProjectVisual palette={p.palette} pattern={p.pattern} />
                  {/* Hover overlay */}
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-bg via-bg/0 to-bg/0 opacity-60 transition-opacity duration-500 group-hover:opacity-30" />
                </div>

                {/* Body */}
                <div className="p-6">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[11px] uppercase tracking-widest text-accent-cyan/80">
                      {p.category}
                    </span>
                    <svg
                      viewBox="0 0 16 16"
                      className="h-3.5 w-3.5 text-ink-muted transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent-cyan"
                      fill="none"
                      aria-hidden
                    >
                      <path
                        d="M4 12 12 4M6 4h6v6"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </div>
                  <h3 className="mt-3 text-lg font-medium tracking-tight">
                    {p.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                    {p.description}
                  </p>
                </div>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

function ProjectVisual({
  palette,
  pattern,
}: {
  palette: { from: string; to: string };
  pattern: 'waves' | 'grid' | 'orb';
}) {
  return (
    <div
      className="absolute inset-0 transition-transform duration-700 ease-out group-hover:scale-105"
      style={{
        background: `radial-gradient(120% 80% at 80% 10%, ${palette.from}22, transparent 60%), radial-gradient(120% 80% at 0% 100%, ${palette.to}22, transparent 60%), #0B1220`,
      }}
    >
      <svg
        viewBox="0 0 400 300"
        className="absolute inset-0 h-full w-full"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          <linearGradient id={`g-${pattern}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor={palette.from} />
            <stop offset="100%" stopColor={palette.to} />
          </linearGradient>
        </defs>

        {pattern === 'waves' && (
          <g stroke={`url(#g-${pattern})`} strokeWidth="1" fill="none" opacity="0.7">
            {Array.from({ length: 8 }).map((_, i) => (
              <path
                key={i}
                d={`M -20 ${80 + i * 20} Q 100 ${60 + i * 20} 200 ${80 + i * 20} T 420 ${80 + i * 20}`}
                strokeOpacity={1 - i * 0.1}
              />
            ))}
            <circle cx="200" cy="150" r="4" fill={palette.from} />
            <circle cx="200" cy="150" r="20" stroke={palette.from} strokeOpacity="0.4" />
            <circle cx="200" cy="150" r="40" stroke={palette.from} strokeOpacity="0.2" />
          </g>
        )}

        {pattern === 'grid' && (
          <g>
            <g stroke={`url(#g-${pattern})`} strokeWidth="0.5" opacity="0.5">
              {Array.from({ length: 14 }).map((_, i) => (
                <line key={`h${i}`} x1="0" y1={i * 22} x2="400" y2={i * 22} />
              ))}
              {Array.from({ length: 18 }).map((_, i) => (
                <line key={`v${i}`} x1={i * 24} y1="0" x2={i * 24} y2="300" />
              ))}
            </g>
            {/* Highlighted nodes */}
            {[
              [120, 88],
              [192, 110],
              [264, 88],
              [192, 176],
              [144, 198],
              [240, 198],
            ].map(([x, y], i) => (
              <g key={i}>
                <rect
                  x={x - 6}
                  y={y - 6}
                  width="12"
                  height="12"
                  rx="2"
                  fill={palette.from}
                  fillOpacity="0.15"
                  stroke={palette.from}
                  strokeWidth="1"
                />
              </g>
            ))}
            <line x1="120" y1="88" x2="192" y2="110" stroke={palette.from} strokeOpacity="0.6" />
            <line x1="192" y1="110" x2="264" y2="88" stroke={palette.from} strokeOpacity="0.6" />
            <line x1="192" y1="110" x2="192" y2="176" stroke={palette.from} strokeOpacity="0.6" />
            <line x1="192" y1="176" x2="144" y2="198" stroke={palette.from} strokeOpacity="0.6" />
            <line x1="192" y1="176" x2="240" y2="198" stroke={palette.from} strokeOpacity="0.6" />
          </g>
        )}

        {pattern === 'orb' && (
          <g>
            <circle cx="200" cy="150" r="90" stroke={`url(#g-${pattern})`} strokeWidth="1" fill="none" />
            <circle cx="200" cy="150" r="60" stroke={`url(#g-${pattern})`} strokeWidth="0.75" fill="none" opacity="0.6" />
            <circle cx="200" cy="150" r="120" stroke={`url(#g-${pattern})`} strokeWidth="0.5" fill="none" opacity="0.3" strokeDasharray="3 5" />
            <circle cx="200" cy="150" r="40" fill={`url(#g-${pattern})`} fillOpacity="0.25" />
            <circle cx="200" cy="150" r="6" fill={palette.from} />
            <circle cx="290" cy="150" r="3" fill={palette.from} />
            <circle cx="110" cy="150" r="2" fill={palette.to} />
          </g>
        )}
      </svg>
    </div>
  );
}
