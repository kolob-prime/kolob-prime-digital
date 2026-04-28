'use client';

const navGroups = [
  {
    title: 'Studio',
    links: [
      { label: 'Services', href: '#services' },
      { label: 'Work', href: '#work' },
      { label: 'Pricing', href: '#pricing' },
      { label: 'Why us', href: '#why' },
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
            <div className="flex items-center gap-2.5">
              <span className="relative flex h-7 w-7 items-center justify-center rounded-md border border-accent-cyan/30 bg-accent-cyan/5">
                <span className="h-2 w-2 rounded-sm bg-accent-cyan shadow-[0_0_12px_rgba(0,229,255,0.8)]" />
              </span>
              <span className="text-sm font-medium tracking-tight">
                Kolob Prime <span className="text-ink-muted">Digital</span>
              </span>
            </div>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-ink-muted">
              Building websites and digital systems for modern businesses.
            </p>
            <p className="mt-6 font-mono text-[11px] uppercase tracking-widest text-ink-muted/70">
              Based in Portugal · Working worldwide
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
