'use client';

import { motion } from 'framer-motion';

/**
 * Hero Orb — a pure SVG/CSS animated "core" that gives the futuristic
 * 3D-object feel without any heavy WebGL/Spline payload.
 *
 * Layers:
 *  - Outer rotating ring (slow)
 *  - Middle counter-rotating ring (faster)
 *  - Inner pulsing core with cyan -> violet glow
 *  - Orbiting particles
 */
export function HeroOrb() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.85 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
      className="relative aspect-square w-full max-w-[440px]"
      aria-hidden="true"
    >
      {/* Soft outer glow */}
      <div className="pointer-events-none absolute inset-0 rounded-full bg-radial-glow opacity-80 blur-2xl" />

      {/* Floating wrapper */}
      <div className="absolute inset-0 animate-float">
        {/* Outer ring — slow spin */}
        <svg
          viewBox="0 0 400 400"
          className="absolute inset-0 h-full w-full animate-spin-slower"
          fill="none"
        >
          <defs>
            <linearGradient id="ring-grad-1" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#00E5FF" stopOpacity="0.6" />
              <stop offset="50%" stopColor="#00E5FF" stopOpacity="0" />
              <stop offset="100%" stopColor="#7C3AED" stopOpacity="0.5" />
            </linearGradient>
          </defs>
          <circle
            cx="200"
            cy="200"
            r="190"
            stroke="url(#ring-grad-1)"
            strokeWidth="0.75"
            strokeDasharray="2 6"
          />
          {/* tick marks */}
          {Array.from({ length: 36 }).map((_, i) => {
            const angle = (i * 360) / 36;
            return (
              <line
                key={i}
                x1="200"
                y1="14"
                x2="200"
                y2={i % 9 === 0 ? '24' : '18'}
                stroke="#00E5FF"
                strokeOpacity={i % 9 === 0 ? '0.5' : '0.18'}
                strokeWidth="1"
                transform={`rotate(${angle} 200 200)`}
              />
            );
          })}
        </svg>

        {/* Mid ring — counter-rotate */}
        <svg
          viewBox="0 0 400 400"
          className="absolute inset-[12%] h-[76%] w-[76%] animate-spin-slow"
          style={{ animationDirection: 'reverse' }}
          fill="none"
        >
          <defs>
            <linearGradient id="ring-grad-2" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#7C3AED" stopOpacity="0" />
              <stop offset="50%" stopColor="#00E5FF" stopOpacity="0.9" />
              <stop offset="100%" stopColor="#7C3AED" stopOpacity="0" />
            </linearGradient>
          </defs>
          <circle
            cx="200"
            cy="200"
            r="180"
            stroke="rgba(255,255,255,0.06)"
            strokeWidth="1"
          />
          <circle
            cx="200"
            cy="200"
            r="180"
            stroke="url(#ring-grad-2)"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeDasharray="80 1000"
          />
          {/* node points on ring */}
          <circle cx="380" cy="200" r="3" fill="#00E5FF" />
          <circle cx="20" cy="200" r="2" fill="#7C3AED" />
        </svg>

        {/* Inner core */}
        <div className="absolute inset-[28%] rounded-full">
          {/* Violet halo */}
          <div className="absolute inset-0 rounded-full bg-accent-violet/20 blur-3xl" />
          {/* Cyan halo */}
          <div className="absolute inset-2 rounded-full bg-accent-cyan/30 blur-2xl animate-pulse-slow" />

          {/* Core sphere */}
          <div className="relative h-full w-full overflow-hidden rounded-full border border-white/10 bg-gradient-to-br from-[#0E1A2E] via-[#0B1220] to-[#000] shadow-[inset_0_0_40px_rgba(0,229,255,0.15),inset_0_-20px_60px_rgba(124,58,237,0.25)]">
            {/* Highlight */}
            <div className="absolute left-[20%] top-[15%] h-1/3 w-1/3 rounded-full bg-white/8 blur-2xl" />
            {/* Equator line */}
            <div className="absolute left-0 right-0 top-1/2 h-px -translate-y-px bg-gradient-to-r from-transparent via-accent-cyan/40 to-transparent" />
            {/* Meridian */}
            <div className="absolute bottom-0 left-1/2 top-0 w-px -translate-x-px bg-gradient-to-b from-transparent via-white/8 to-transparent" />
            {/* Core dot */}
            <div className="absolute left-1/2 top-1/2 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent-cyan shadow-[0_0_20px_4px_rgba(0,229,255,0.7)] animate-shimmer" />
          </div>
        </div>

        {/* Orbiting particle (top-right) */}
        <div className="absolute inset-0 animate-spin-slow">
          <div className="absolute left-1/2 top-0 h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-accent-cyan shadow-[0_0_10px_2px_rgba(0,229,255,0.8)]" />
        </div>
        {/* Orbiting particle (bottom-left, reverse) */}
        <div
          className="absolute inset-[8%] animate-spin-slower"
          style={{ animationDirection: 'reverse' }}
        >
          <div className="absolute bottom-0 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-accent-violet shadow-[0_0_8px_2px_rgba(124,58,237,0.8)]" />
        </div>
      </div>
    </motion.div>
  );
}
