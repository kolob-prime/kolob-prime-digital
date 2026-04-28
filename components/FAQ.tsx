'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Reveal } from '@/components/ui/Reveal';

const faqs = [
  {
    q: 'How long does a project take?',
    a: 'It depends on scope, but most projects ship in 2–8 weeks. We work in tight cycles and share progress every few days, so you always know where things stand.',
  },
  {
    q: 'Do you work remotely?',
    a: "Yes, 100%. We're based in Portugal and work with clients across Europe and beyond. All communication is async-friendly with regular check-ins.",
  },
  {
    q: 'How do you price your work?',
    a: 'Every project is scoped individually after a free discovery call. We send a clear, fixed-price proposal — no hourly rates, no surprises, no scope creep.',
  },
  {
    q: 'What happens after launch?',
    a: 'Every project includes a 30-day post-launch support window. After that, we offer light retainer packages for ongoing changes, or hand off the codebase fully documented so your team can run it.',
  },
  {
    q: 'Can I start small and scale up?',
    a: 'Absolutely. Many clients start with a single website or tool and come back for systems or apps once they see how we work. No lock-in, no minimum commitment.',
  },
  {
    q: 'How do I get started?',
    a: 'Fill in the contact form below or email hello@kolobprime.digital. We reply within one business day with a few questions to scope the project.',
  },
];

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  function toggle(index: number) {
    setOpenIndex((prev) => (prev === index ? null : index));
  }

  return (
    <section id="faq" className="relative border-y border-line bg-bg-section/50 py-24 sm:py-32">
      <div className="container-tight">
        <Reveal className="mx-auto max-w-3xl text-center">
          <span className="eyebrow justify-center">/05</span>
          <h2 className="mt-4 text-h1 font-medium text-balance">Questions we get a lot.</h2>
        </Reveal>

        <div className="mx-auto mt-14 max-w-3xl">
          {faqs.map((item, index) => {
            const open = openIndex === index;
            return (
              <div key={item.q} className="border-b border-line last:border-b-0">
                <button
                  type="button"
                  onClick={() => toggle(index)}
                  className="flex w-full items-start justify-between gap-4 py-5 text-left transition-colors hover:text-ink"
                  aria-expanded={open}
                >
                  <span className="text-base font-medium tracking-tight">{item.q}</span>
                  <span className="mt-0.5 shrink-0 font-mono text-lg leading-none text-ink-muted">
                    {open ? '×' : '+'}
                  </span>
                </button>
                <AnimatePresence initial={false}>
                  {open ? (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <p className="pb-5 text-sm leading-relaxed text-ink-muted">{item.a}</p>
                    </motion.div>
                  ) : null}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
