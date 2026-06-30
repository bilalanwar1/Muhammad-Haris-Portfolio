import { AnimatedSection } from '@/components/AnimatedSection';
import { SectionHeading } from '@/components/SectionHeading';
import { siteConfig, stats } from '@/data/portfolio';

export function About() {
  return (
    <AnimatedSection id="about" className="py-24">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          label="About"
          title="Building digital products that matter"
          description="I'm passionate about turning ideas into polished, performant web applications."
        />

        <div className="grid gap-12 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="space-y-5 text-base leading-relaxed text-muted">
            <p>
              I&apos;m <span className="text-foreground">{siteConfig.name}</span>, a{' '}
              {siteConfig.title.toLowerCase()} based in {siteConfig.location}. I specialize in
              building modern web applications with React, Next.js, and TypeScript — from sleek
              landing pages to complex full-stack platforms.
            </p>
            <p>
              My approach combines clean architecture with attention to detail. I care about
              performance, accessibility, and user experience equally, because great software
              should feel effortless to use.
            </p>
            <p>
              When I&apos;m not coding, you&apos;ll find me exploring new frameworks, contributing
              to open source, or refining my design skills in Figma.
            </p>
          </div>

          <div className="grid grid-cols-3 gap-4">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="rounded-2xl border border-border bg-surface p-5 text-center"
              >
                <p
                  className="text-2xl font-bold text-gradient sm:text-3xl"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  {stat.value}
                </p>
                <p className="mt-1 text-xs text-muted sm:text-sm">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </AnimatedSection>
  );
}
