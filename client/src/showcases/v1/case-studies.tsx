import { useEffect, useState } from 'react';
import { m, useReducedMotion } from 'framer-motion';
import { CheckCircle2, ChevronDown } from 'lucide-react';
import { CASE_STUDIES } from '@/data';
import Section from '@/components/layout/section';
import { cn } from '@/lib/utils';

export default function CaseStudies() {
  const prefersReduced = useReducedMotion();
  const [expandedSlugs, setExpandedSlugs] = useState<Record<string, boolean>>(() => {
    const initial: Record<string, boolean> = {};
    CASE_STUDIES.forEach((study, idx) => {
      initial[study.slug] = idx === 0;
    });
    return initial;
  });

  // Automatically expand a case study if navigated to via #work-<slug> hash
  useEffect(() => {
    const syncFromHash = () => {
      const hash = window.location.hash;
      if (!hash.startsWith('#work-')) return;
      const targetSlug = hash.slice('#work-'.length);
      if (CASE_STUDIES.some((study) => study.slug === targetSlug)) {
        setExpandedSlugs((prev) => (prev[targetSlug] ? prev : { ...prev, [targetSlug]: true }));
      }
    };

    syncFromHash();
    window.addEventListener('hashchange', syncFromHash);
    return () => window.removeEventListener('hashchange', syncFromHash);
  }, []);

  const toggleStudy = (slug: string) => {
    setExpandedSlugs((prev) => ({ ...prev, [slug]: !prev[slug] }));
  };

  return (
    <Section
      id="work"
      index="03"
      eyebrow="CASE STUDIES"
      title="Selected architecture work"
      lede="Production systems examined through context, constraints, architectural boundaries, key trade-offs, and outcomes."
    >
      <div className="space-y-6">
        {CASE_STUDIES.map((study, idx) => {
          const isExpanded = Boolean(expandedSlugs[study.slug]);
          const panelId = `work-panel-${study.slug}`;
          const triggerId = `work-trigger-${study.slug}`;
          const specNumber = `SPEC 03.${idx + 1}`;

          return (
            <m.article
              key={study.slug}
              id={`work-${study.slug}`}
              initial={prefersReduced ? false : { opacity: 0, y: 10 }}
              animate={prefersReduced ? { opacity: 1, y: 0 } : undefined}
              whileInView={prefersReduced ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={
                prefersReduced ? { duration: 0 } : { duration: 0.3, ease: 'easeOut' }
              }
              className="hairline tick-corners scroll-mt-24 rounded-[var(--radius)] bg-card/90 p-5 sm:p-7"
            >
              {/* Specification header */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line pb-4">
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs text-muted-foreground">
                  <span className="font-medium text-signal">{specNumber}</span>
                  <span aria-hidden="true">/</span>
                  <span>{study.employer}</span>
                  <span aria-hidden="true">·</span>
                  <span>{study.period}</span>
                </div>

                {study.outcomesPending ? (
                  <span className="hairline inline-flex items-center rounded-sm bg-muted/60 px-2 py-0.5 font-mono text-[11px] tracking-wider text-muted-foreground uppercase">
                    metrics pending
                  </span>
                ) : null}
              </div>

              {/* Title & role */}
              <div className="mt-4 flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
                <div>
                  <h3 className="font-display text-xl leading-snug font-semibold text-foreground sm:text-2xl">
                    {study.title}
                  </h3>
                  <p className="mt-1 font-mono text-xs text-trace">
                    {study.role} · {study.client}
                  </p>
                </div>

                <button
                  id={triggerId}
                  type="button"
                  aria-expanded={isExpanded}
                  aria-controls={panelId}
                  onClick={() => toggleStudy(study.slug)}
                  className="hairline inline-flex shrink-0 items-center justify-center gap-2 self-start rounded-[var(--radius)] bg-background px-3.5 py-2 font-mono text-xs font-medium text-foreground transition-colors hover:border-signal hover:text-signal"
                >
                  <span>{isExpanded ? 'Hide blueprint' : 'Inspect architecture'}</span>
                  <ChevronDown
                    className={cn(
                      'h-3.5 w-3.5 transition-transform duration-200',
                      isExpanded && 'rotate-180',
                    )}
                    aria-hidden="true"
                  />
                </button>
              </div>

              {/* Context -> Problem summary (always visible) */}
              <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2">
                <div className="hairline rounded-sm bg-background/70 p-4">
                  <h4 className="eyebrow mb-2 text-muted-foreground">Context</h4>
                  <p className="text-sm leading-relaxed text-foreground/90">{study.context}</p>
                </div>
                <div className="hairline rounded-sm bg-background/70 p-4">
                  <h4 className="eyebrow mb-2 text-signal">Problem</h4>
                  <p className="text-sm leading-relaxed text-foreground/90">{study.problem}</p>
                </div>
              </div>

              {/* Expandable blueprint details — kept in DOM for SSR/prerender completeness */}
              <div
                id={panelId}
                role="region"
                aria-labelledby={triggerId}
                className={cn(
                  'grid transition-[grid-template-rows,opacity] duration-200 ease-out',
                  isExpanded
                    ? 'visible mt-6 grid-rows-[1fr] opacity-100'
                    : 'invisible mt-0 grid-rows-[0fr] opacity-0',
                )}
              >
                <div className="overflow-hidden">
                  <div className="space-y-6 border-t border-line pt-6">
                    {/* Architecture */}
                    <div>
                      <h4 className="eyebrow mb-3 text-trace">Architecture</h4>
                      <ol className="space-y-2.5 text-sm leading-relaxed text-foreground/90">
                        {study.architecture.map((item, itemIdx) => (
                          <li key={item} className="flex items-start gap-3">
                            <span className="mt-0.5 shrink-0 font-mono text-xs text-trace">
                              {String(itemIdx + 1).padStart(2, '0')}
                            </span>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ol>
                    </div>

                    {/* Decisions & trade-offs */}
                    <div>
                      <h4 className="eyebrow mb-3 text-signal">Decisions &amp; trade-offs</h4>
                      <div className="space-y-3">
                        {study.decisions.map((entry) => (
                          <div
                            key={entry.decision}
                            className="hairline grid grid-cols-1 gap-3 rounded-sm bg-background/70 p-4 md:grid-cols-2"
                          >
                            <div>
                              <span className="font-mono text-[11px] tracking-wider text-muted-foreground uppercase">
                                Decision
                              </span>
                              <p className="mt-1 text-sm leading-relaxed font-medium text-foreground">
                                {entry.decision}
                              </p>
                            </div>
                            <div className="border-t border-line/70 pt-3 md:border-t-0 md:border-l md:pt-0 md:pl-4">
                              <span className="font-mono text-[11px] tracking-wider text-muted-foreground uppercase">
                                Trade-off
                              </span>
                              <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                                {entry.tradeoff}
                              </p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Outcome */}
                    <div>
                      <div className="mb-3 flex flex-wrap items-center gap-2">
                        <h4 className="eyebrow text-ok">Outcome</h4>
                        {study.outcomesPending ? (
                          <span className="font-mono text-[11px] text-muted-foreground">
                            — qualitative summary (verified metrics pending)
                          </span>
                        ) : null}
                      </div>
                      <ul className="space-y-2 text-sm leading-relaxed text-foreground/90">
                        {study.outcomes.map((outcome) => (
                          <li key={outcome} className="flex items-start gap-2.5">
                            <CheckCircle2
                              className="mt-0.5 h-4 w-4 shrink-0 text-ok"
                              aria-hidden="true"
                            />
                            <span>{outcome}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </div>

              {/* Stack chips */}
              <div className="mt-6 border-t border-line/70 pt-4">
                <h4 className="sr-only">Technology stack</h4>
                <ul className="flex flex-wrap gap-1.5">
                  {study.stack.map((tech) => (
                    <li
                      key={tech}
                      className="hairline rounded-sm bg-background/80 px-2.5 py-1 font-mono text-xs text-muted-foreground"
                    >
                      {tech}
                    </li>
                  ))}
                </ul>
              </div>
            </m.article>
          );
        })}
      </div>
    </Section>
  );
}
