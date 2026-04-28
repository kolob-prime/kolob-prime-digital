'use client';

import { useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { fadeUp, stagger } from '@/lib/motion';

const projectTypes = [
  'Website',
  'Booking System',
  'Internal Tool / Dashboard',
  'Custom App / MVP',
  'Not sure yet',
] as const;

type FormState = 'idle' | 'loading' | 'success';

const inputClass =
  'w-full rounded-xl border border-line bg-white/[0.03] px-4 py-3 text-sm text-ink placeholder:text-ink-muted/50 outline-none transition-all duration-200 focus:border-accent-cyan/40 focus:bg-white/[0.05] focus:ring-2 focus:ring-accent-cyan/10';

async function parseResponseError(res: Response): Promise<string> {
  try {
    const data: unknown = await res.json();
    if (data && typeof data === 'object' && 'error' in data) {
      const e = (data as { error?: unknown }).error;
      if (typeof e === 'string') return e;
    }
  } catch {
    /* ignore */
  }
  return 'Failed to send message.';
}

export function FinalCTA() {
  const formRef = useRef<HTMLFormElement>(null);
  const [formKey, setFormKey] = useState(0);
  const [formState, setFormState] = useState<FormState>('idle');
  const [selectedType, setSelectedType] = useState<string>('');
  const [errorMsg, setErrorMsg] = useState<string>('');

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setErrorMsg('');

    if (!selectedType) {
      setErrorMsg('Please select a project type.');
      return;
    }

    setFormState('loading');
    const form = e.currentTarget;
    const data = new FormData(form);
    const name = data.get('name');
    const email = data.get('email');
    const message = data.get('message');

    const payload = {
      name: typeof name === 'string' ? name : '',
      email: typeof email === 'string' ? email : '',
      projectType: selectedType,
      message: typeof message === 'string' ? message : '',
    };

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      if (!res.ok) {
        throw new Error(await parseResponseError(res));
      }

      setFormState('success');
    } catch (err) {
      setFormState('idle');
      setErrorMsg(err instanceof Error ? err.message : 'Something went wrong.');
    }
  }

  function resetForm() {
    setFormKey((k) => k + 1);
    setFormState('idle');
    setSelectedType('');
    setErrorMsg('');
    formRef.current?.reset();
  }

  return (
    <section id="contact" className="relative py-24 sm:py-32">
      <div className="container-tight">
        <div className="relative overflow-hidden rounded-3xl border border-line bg-bg-section">
          <div className="pointer-events-none absolute inset-0 bg-grid-faint bg-[size:48px_48px] opacity-30 mask-fade-b" />
          <div className="pointer-events-none absolute -top-24 left-1/2 h-64 w-[520px] -translate-x-1/2 rounded-full bg-accent-cyan/[0.08] blur-3xl" />

          <div className="relative grid lg:grid-cols-[1fr_1.1fr]">
            {/* Left column */}
            <div className="border-b border-line p-10 sm:p-14 lg:border-b-0 lg:border-r lg:border-line">
              <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.25 }}
                variants={stagger}
              >
                <motion.span variants={fadeUp} className="eyebrow">
                  Let&apos;s build
                </motion.span>

                <motion.h2
                  variants={fadeUp}
                  className="mt-6 max-w-xl text-display font-medium text-balance"
                >
                  Ready to build something that{' '}
                  <span className="bg-gradient-to-r from-accent-cyan via-accent-cyan to-accent-violet bg-clip-text text-transparent">
                    actually works
                  </span>
                  ?
                </motion.h2>

                <motion.p variants={fadeUp} className="mt-6 max-w-md text-pretty text-ink-muted">
                  Tell us what you&apos;re trying to ship. We&apos;ll reply within one business day with a
                  clear path forward — no fluff, no upsell.
                </motion.p>

                <motion.ul variants={fadeUp} className="mt-8 space-y-3 text-sm text-ink-muted">
                  {[
                    'Reply within 1 business day',
                    'Free 30-min discovery call',
                    'No commitment required',
                  ].map((text) => (
                    <li key={text} className="flex items-start gap-2.5">
                      <svg
                        viewBox="0 0 16 16"
                        className="mt-0.5 h-4 w-4 flex-none text-accent-cyan"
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
                      <span>{text}</span>
                    </li>
                  ))}
                </motion.ul>

                <motion.div
                  variants={fadeUp}
                  className="mt-10 inline-flex items-center gap-3 rounded-full border border-line bg-bg-section/60 px-4 py-2"
                >
                  <span className="relative flex h-2 w-2">
                    <span className="absolute inset-0 animate-ping rounded-full bg-accent-cyan/60" />
                    <span className="relative h-2 w-2 rounded-full bg-accent-cyan" />
                  </span>
                  <span className="font-mono text-xs uppercase tracking-widest text-ink-muted">
                    Currently taking new projects
                  </span>
                </motion.div>
              </motion.div>
            </div>

            {/* Right column — form */}
            <div className="p-10 sm:p-14">
              <AnimatePresence mode="wait">
                {formState === 'success' ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                    className="flex min-h-[320px] flex-col items-center justify-center py-8 text-center"
                  >
                    <div className="relative flex h-16 w-16 items-center justify-center rounded-full border border-accent-cyan/40 bg-accent-cyan/10 shadow-[0_0_40px_-8px_rgba(0,229,255,0.45)]">
                      <motion.svg
                        viewBox="0 0 24 24"
                        className="h-8 w-8 text-accent-cyan"
                        fill="none"
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ delay: 0.15, type: 'spring', stiffness: 400, damping: 18 }}
                        aria-hidden
                      >
                        <path
                          d="m5 12 5 5L19 7"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </motion.svg>
                    </div>
                    <h3 className="mt-8 text-xl font-medium tracking-tight text-ink">Message sent!</h3>
                    <p className="mt-3 max-w-sm text-sm leading-relaxed text-ink-muted">
                      Thanks for reaching out. We&apos;ll be in touch within one business day.
                    </p>
                    <button
                      type="button"
                      onClick={resetForm}
                      className="btn-ghost mt-8 gap-2"
                    >
                      Send another message
                      <svg viewBox="0 0 16 16" className="h-4 w-4" fill="none" aria-hidden>
                        <path
                          d="M3 8h10M9 4l4 4-4 4"
                          stroke="currentColor"
                          strokeWidth="1.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </button>
                  </motion.div>
                ) : (
                  <form
                    key={formKey}
                    ref={formRef}
                    onSubmit={handleSubmit}
                    className="space-y-5"
                  >
                    <div>
                      <label htmlFor="contact-name" className="mb-1.5 block text-xs font-medium text-ink-muted">
                        Name
                      </label>
                      <input
                        id="contact-name"
                        name="name"
                        type="text"
                        required
                        autoComplete="name"
                        placeholder="Ana Costa"
                        disabled={formState === 'loading'}
                        className={inputClass}
                      />
                    </div>

                    <div>
                      <label htmlFor="contact-email-field" className="mb-1.5 block text-xs font-medium text-ink-muted">
                        Email
                      </label>
                      <input
                        id="contact-email-field"
                        name="email"
                        type="email"
                        required
                        autoComplete="email"
                        placeholder="ana@empresa.pt"
                        disabled={formState === 'loading'}
                        className={inputClass}
                      />
                    </div>

                    <div>
                      <span className="mb-2 block text-xs font-medium text-ink-muted">Project type</span>
                      <div className="flex flex-wrap gap-2">
                        {projectTypes.map((label) => {
                          const selected = selectedType === label;
                          return (
                            <button
                              key={label}
                              type="button"
                              disabled={formState === 'loading'}
                              onClick={() => {
                                setSelectedType(label);
                                setErrorMsg('');
                              }}
                              className={`rounded-full border px-3 py-1.5 text-xs font-medium transition-colors ${
                                selected
                                  ? 'border-accent-cyan/60 bg-accent-cyan/10 text-ink'
                                  : 'border-line bg-white/[0.02] text-ink-muted hover:border-accent-cyan/30'
                              }`}
                            >
                              {label}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div>
                      <label htmlFor="contact-message" className="mb-1.5 block text-xs font-medium text-ink-muted">
                        Message
                      </label>
                      <textarea
                        id="contact-message"
                        name="message"
                        required
                        rows={4}
                        placeholder="Tell us about your project..."
                        disabled={formState === 'loading'}
                        className={`${inputClass} min-h-[120px] resize-y`}
                      />
                    </div>

                    <div className="pt-1">
                      <button
                        type="submit"
                        disabled={formState === 'loading'}
                        className="btn-primary group flex w-full justify-center disabled:pointer-events-none disabled:opacity-60"
                      >
                        {formState === 'loading' ? (
                          <>
                            <svg
                              className="h-4 w-4 animate-spin"
                              viewBox="0 0 24 24"
                              fill="none"
                              aria-hidden
                            >
                              <circle
                                className="opacity-25"
                                cx="12"
                                cy="12"
                                r="10"
                                stroke="currentColor"
                                strokeWidth="4"
                              />
                              <path
                                className="opacity-75"
                                fill="currentColor"
                                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                              />
                            </svg>
                            <span>Sending…</span>
                          </>
                        ) : (
                          <>
                            Send message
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
                          </>
                        )}
                      </button>
                      {errorMsg ? (
                        <p className="mt-2 text-xs text-red-400">{errorMsg}</p>
                      ) : null}
                    </div>
                  </form>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
