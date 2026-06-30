'use client';

import { motion } from 'framer-motion';
import { siteConfig } from '@/data/portfolio';

export function Hero() {
  return (
    <section className="relative flex min-h-screen items-center overflow-hidden pt-20">
      <div className="pointer-events-none absolute inset-0 grid-pattern opacity-40" />
      <div className="pointer-events-none absolute -top-32 left-1/2 h-[500px] w-[700px] -translate-x-1/2 rounded-full bg-accent/10 blur-[120px]" />
      <div className="pointer-events-none absolute bottom-0 right-0 h-[400px] w-[400px] rounded-full bg-accent-secondary/10 blur-[100px]" />

      <div className="relative mx-auto max-w-6xl px-6 py-24">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-surface px-4 py-1.5 text-sm text-muted">
            <span className="h-2 w-2 animate-pulse rounded-full bg-accent" />
            Available for freelance work
          </p>

          <h1
            className="max-w-4xl text-5xl font-bold leading-[1.1] tracking-tight sm:text-6xl lg:text-7xl"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            Hi, I&apos;m{' '}
            <span className="text-gradient">{siteConfig.name}</span>
          </h1>

          <p className="mt-6 max-w-2xl text-xl text-muted sm:text-2xl">
            {siteConfig.title}. {siteConfig.tagline}
          </p>

          <div className="mt-10 flex flex-wrap gap-4">
            <a
              href="#projects"
              className="glow-accent inline-flex items-center gap-2 rounded-full bg-accent px-7 py-3.5 text-sm font-semibold text-background transition hover:bg-accent/90"
            >
              View my work
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden
              >
                <path d="M5 12h14" />
                <path d="m12 5 7 7-7 7" />
              </svg>
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-7 py-3.5 text-sm font-semibold text-foreground transition hover:border-accent/50 hover:bg-surface-elevated"
            >
              Contact me
            </a>
          </div>

          <div className="mt-16 flex flex-wrap gap-6">
            {[
              { label: 'GitHub', href: siteConfig.social.github },
              { label: 'LinkedIn', href: siteConfig.social.linkedin },
              { label: 'Twitter', href: siteConfig.social.twitter },
            ].map((link) => (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-muted transition hover:text-accent"
              >
                {link.label} ↗
              </a>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
