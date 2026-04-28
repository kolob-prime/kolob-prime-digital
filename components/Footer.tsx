'use client';

import { Logo } from '@/components/Logo';

const navGroups = [
  {
    title: 'Studio',
    links: [
      { label: 'Services', href: '#services' },
      { label: 'What we build', href: '#what-we-build' },
      { label: 'Why us', href: '#why' },
      { label: 'How we work', href: '#how-we-work' },
    ],
  },
  {
    title: 'Contact',
    links: [
      { label: 'hello@kolobprime.digital', href: 'mailto:hello@kolobprime.digital' },
      { label: 'Book a call', href: '#contact' },
    ],
  },
];

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative border-t border-line bg-bg-section/40">
      <div className="container-tight py-16">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr]">
          {/* Brand */}
          <div>
            <div className="flex items-center">
              <Logo className="h-7 w-auto max-w-[min(100%,200px)] opacity-95 sm:h-8 sm:max-w-[220px]" />
            </div>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-ink-muted">
              Boutique digital studio · Portugal · Working across Europe.
            </p>
          </div>

          {/* Nav groups */}
          {navGroups.map((group) => (
            <div key={group.title}>
              <h4 className="font-mono text-[11px] uppercase tracking-widest text-ink-muted/70">
                {group.title}
              </h4>
              <ul className="mt-4 space-y-2.5">
                {group.links.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      className="text-sm text-ink-muted transition-colors hover:text-accent-cyan"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-line pt-6 sm:flex-row sm:items-center">
          <p className="text-xs text-ink-muted">
            © {year} Kolob Prime Digital. All rights reserved.
          </p>
          <p className="font-mono text-[11px] uppercase tracking-widest text-ink-muted/70">
            Built with Next.js · TypeScript · Tailwind
          </p>
        </div>
      </div>

      {/* Bottom accent line */}
      <div className="h-px w-full bg-gradient-to-r from-transparent via-accent-cyan/30 to-transparent" />
    </footer>
  );
}
