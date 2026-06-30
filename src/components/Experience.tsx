import { AnimatedSection } from '@/components/AnimatedSection';
import { SectionHeading } from '@/components/SectionHeading';
import { experience } from '@/data/portfolio';

export function Experience() {
  return (
    <AnimatedSection id="experience" className="border-y border-border/60 bg-surface/50 py-24">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          label="Experience"
          title="Where I've worked"
          description="My professional journey building web products for clients and teams."
        />

        <div className="relative space-y-8 before:absolute before:left-[7px] before:top-2 before:h-[calc(100%-16px)] before:w-px before:bg-border md:before:left-1/2 md:before:-translate-x-px">
          {experience.map((item, index) => (
            <AnimatedSection key={`${item.company}-${item.role}`} delay={index * 0.1}>
              <div
                className={`relative grid gap-4 md:grid-cols-2 md:gap-12 ${
                  index % 2 === 0 ? '' : 'md:[&>div:first-child]:order-2'
                }`}
              >
                <div className="md:text-right">
                  <p className="text-sm font-medium text-accent">{item.period}</p>
                  <h3
                    className="mt-1 text-lg font-semibold text-foreground"
                    style={{ fontFamily: 'var(--font-display)' }}
                  >
                    {item.role}
                  </h3>
                  <p className="text-sm text-muted">{item.company}</p>
                </div>

                <div className="relative rounded-2xl border border-border bg-surface p-6 md:mt-0">
                  <span className="absolute -left-[25px] top-6 hidden h-3 w-3 rounded-full border-2 border-accent bg-background md:block md:-left-[calc(50%+5px)]" />
                  <p className="text-sm leading-relaxed text-muted">{item.description}</p>
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </AnimatedSection>
  );
}
