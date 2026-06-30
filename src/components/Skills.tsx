import { AnimatedSection } from '@/components/AnimatedSection';
import { SectionHeading } from '@/components/SectionHeading';
import { skills } from '@/data/portfolio';

export function Skills() {
  return (
    <AnimatedSection id="skills" className="border-y border-border/60 bg-surface/50 py-24">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          label="Skills"
          title="Technologies I work with"
          description="A toolkit honed through real-world projects and continuous learning."
        />

        <div className="grid gap-6 md:grid-cols-3">
          {skills.map((group, index) => (
            <AnimatedSection key={group.category} delay={index * 0.1}>
              <div className="h-full rounded-2xl border border-border bg-surface p-6 transition hover:border-accent/30">
                <h3
                  className="mb-4 text-lg font-semibold text-foreground"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  {group.category}
                </h3>
                <ul className="flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="rounded-lg border border-border bg-surface-elevated px-3 py-1.5 text-sm text-muted"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </AnimatedSection>
  );
}
