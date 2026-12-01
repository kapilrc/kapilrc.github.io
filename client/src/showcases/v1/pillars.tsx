import { m, useReducedMotion } from 'framer-motion';
import {
  ArrowUpRight,
  Blocks,
  Gauge,
  GitBranch,
  Layers,
  ShieldCheck,
  Workflow,
  type LucideIcon,
} from 'lucide-react';
import { PILLARS } from '@/data';
import Section from '@/components/layout/section';

const PILLAR_ICONS: Record<string, LucideIcon> = {
  Blocks,
  Workflow,
  Gauge,
  Layers,
  ShieldCheck,
  GitBranch,
};

export default function Pillars() {
  const prefersReduced = useReducedMotion();

  return (
    <Section
      id="pillars"
      index="02"
      eyebrow="PILLARS"
      title="What I architect"
      lede="Six interconnected engineering domains — each grounded in production systems, explicit boundaries, and repeatable delivery practices."
    >
      <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
        {PILLARS.map((pillar, idx) => {
          const Icon = PILLAR_ICONS[pillar.icon] ?? Blocks;
          const code = `P-0${idx + 1}`;

          return (
            <m.article
              key={pillar.id}
              initial={prefersReduced ? false : { opacity: 0, y: 10 }}
              animate={prefersReduced ? { opacity: 1, y: 0 } : undefined}
              whileInView={prefersReduced ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={
                prefersReduced
                  ? { duration: 0 }
                  : { duration: 0.28, delay: Math.min(idx * 0.05, 0.25), ease: 'easeOut' }
              }
              className="hairline tick-corners flex flex-col justify-between rounded-[var(--radius)] bg-card/90 p-6 transition-colors hover:border-trace/70"
            >
              <div>
                <div className="mb-4 flex items-center justify-between gap-3">
                  <span className="hairline inline-flex h-9 w-9 items-center justify-center rounded-sm bg-background text-signal">
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <span className="font-mono text-[11px] tracking-widest text-muted-foreground">
                    {code}
                  </span>
                </div>

                <h3 className="font-display text-lg leading-snug font-semibold text-foreground">
                  {pillar.title}
                </h3>

                <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">
                  {pillar.summary}
                </p>

                <ul className="mt-4 space-y-2 border-t border-line/70 pt-4 text-sm leading-relaxed text-foreground/90">
                  {pillar.evidence.map((point) => (
                    <li key={point} className="flex items-start gap-2.5">
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1.5 w-1.5 shrink-0 bg-trace"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {pillar.caseStudySlug ? (
                <div className="mt-5 border-t border-line/70 pt-4">
                  <a
                    href={`#work-${pillar.caseStudySlug}`}
                    className="inline-flex items-center gap-1.5 font-mono text-xs font-medium text-trace transition-colors hover:text-signal"
                  >
                    <span>See case study →</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              ) : null}
            </m.article>
          );
        })}
      </div>
    </Section>
  );
}
