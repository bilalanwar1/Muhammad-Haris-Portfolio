'use client';

import { motion } from 'framer-motion';
import { FormEvent, useState } from 'react';
import { AnimatedSection } from '@/components/AnimatedSection';
import { SectionHeading } from '@/components/SectionHeading';
import { siteConfig } from '@/data/portfolio';

export function Contact() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitted(true);
  };

  return (
    <AnimatedSection id="contact" className="py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid gap-12 lg:grid-cols-2">
          <div>
            <SectionHeading
              label="Contact"
              title="Let's work together"
              description="Have a project in mind or want to say hello? I'd love to hear from you."
            />

            <div className="space-y-4">
              <a
                href={`mailto:${siteConfig.email}`}
                className="flex items-center gap-3 text-muted transition hover:text-accent"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-lg border border-border bg-surface">
                  ✉
                </span>
                {siteConfig.email}
              </a>
              <p className="flex items-center gap-3 text-muted">
                <span className="flex h-10 w-10 items-center justify-center rounded-lg border border-border bg-surface">
                  📍
                </span>
                {siteConfig.location}
              </p>
            </div>
          </div>

          <motion.form
            onSubmit={handleSubmit}
            className="rounded-2xl border border-border bg-surface p-6 sm:p-8"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            {submitted ? (
              <div className="flex h-full min-h-[280px] flex-col items-center justify-center text-center">
                <p className="text-4xl">✓</p>
                <p
                  className="mt-4 text-xl font-semibold text-foreground"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  Message sent!
                </p>
                <p className="mt-2 text-sm text-muted">
                  Thanks for reaching out. I&apos;ll get back to you soon.
                </p>
              </div>
            ) : (
              <>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="name" className="mb-1.5 block text-sm text-muted">
                      Name
                    </label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      required
                      className="w-full rounded-lg border border-border bg-surface-elevated px-4 py-2.5 text-sm text-foreground outline-none transition focus:border-accent"
                      placeholder="Your name"
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="mb-1.5 block text-sm text-muted">
                      Email
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      required
                      className="w-full rounded-lg border border-border bg-surface-elevated px-4 py-2.5 text-sm text-foreground outline-none transition focus:border-accent"
                      placeholder="you@example.com"
                    />
                  </div>
                </div>
                <div className="mt-4">
                  <label htmlFor="message" className="mb-1.5 block text-sm text-muted">
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={5}
                    className="w-full resize-none rounded-lg border border-border bg-surface-elevated px-4 py-2.5 text-sm text-foreground outline-none transition focus:border-accent"
                    placeholder="Tell me about your project..."
                  />
                </div>
                <button
                  type="submit"
                  className="mt-6 w-full rounded-full bg-accent py-3 text-sm font-semibold text-background transition hover:bg-accent/90"
                >
                  Send message
                </button>
              </>
            )}
          </motion.form>
        </div>
      </div>
    </AnimatedSection>
  );
}
