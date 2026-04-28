'use client';

import { useId } from 'react';

type LogoProps = {
  className?: string;
};

export function Logo({ className = '' }: LogoProps) {
  const uid = useId().replace(/\W/g, '');
  const gradId = `kp-logo-grad-${uid}`;

  return (
    <div className={`flex items-center gap-3 ${className}`}>
      <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center" aria-hidden="true">
        <svg viewBox="0 0 40 40" className="h-full w-full" fill="none" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient
              id={gradId}
              x1="0"
              y1="0"
              x2="40"
              y2="40"
              gradientUnits="userSpaceOnUse"
            >
              <stop stopColor="#00E5FF" />
              <stop offset="1" stopColor="#7C3AED" />
            </linearGradient>
          </defs>
          <rect width="40" height="40" rx="3" fill={`url(#${gradId})`} />
          <rect x="8" y="8" width="24" height="24" rx="2" fill="#070A12" />
          <rect x="14" y="14" width="12" height="12" rx="2" fill={`url(#${gradId})`} />
        </svg>
      </span>
      <span className="flex items-baseline gap-1.5">
        <span className="font-medium tracking-tight text-ink">Kolob Prime</span>
        <span className="font-light text-ink-muted">Digital</span>
      </span>
    </div>
  );
}
