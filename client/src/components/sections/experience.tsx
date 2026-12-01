import { useState } from 'react';
import { m, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, ChevronDown, MapPin } from 'lucide-react';
import { CASE_STUDIES, EXPERIENCE, PROFILE } from '@/data';
import Section from '@/components/layout/section';
import { cn } from '@/lib/utils';

const MONTH_NAMES = [
  'Jan',
  'Feb',
  'Mar',
  'Apr',
  'May',
  'Jun',
  'Jul',
  'Aug',
  'Sep',
  'Oct',
  'Nov',
  'Dec',
] as const;

function formatYearMonth(value: string): string {
  if (value === 'present') return 'Present';
  const [year, monthStr] = value.split('-');
  const monthIndex = Number(monthStr) - 1;
  if (!year || Number.isNaN(monthIndex) || monthIndex < 0 || monthIndex > 11) {
    return value;
  }
  return `${MONTH_NAMES[monthIndex]} ${year}`;
}

const CASE_STUDY_TITLE_MAP: Record<string, string> = Object.fromEntries(
  CASE_STUDIES.map((study) => [study.slug, study.title]),
);

export default function Experience() {
  const prefersReduced = useReducedMotion();
  const [expandedKeys, setExpandedKeys] = useState<Record<string, boolean>>(() => {
    const initial: Record<string, boolean> = {};
    EXPERIENCE.forEach((role) => {
      const key = `${role.company}-${role.start}`;
      initial[key] = role.end === 'present';
    });
    return initial;
  });

  const earliestYear =
    EXPERIENCE.length > 0
      ? EXPERIENCE[EXPERIENCE.length - 1].start.split('-')[0]
      : '2010';

  const toggleRole = (key: string) => {
    setExpandedKeys((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <Section
      id="experience"
      index="04"
      eyebrow="EXPERIENCE"
      title="Career timeline"
      lede={`${PROFILE.yearsExperience}+ years progressing from full-stack web engineering to principal architecture across enterprise platforms.`}
    >
      {/* Timeline dimension span header */}
      <div className="mb-8 flex items-center gap-2 font-mono text-xs text-muted-foreground">
        <span aria-hidden="true" className="h-3.5 w-px bg-signal" />
        <span className="text-foreground">{earliestYear}</span>
        <span aria-hidden="true" className="h-px flex-1 bg-line" />
        <span className="uppercase tracking-widest text-trace">Chronological elevation</span>
        <span aria-hidden="true" className="h-px flex-1 bg-line" />
        <span className="text-signal">Present</span>
        <span aria-hidden="true" className="h-3.5 w-px bg-signal" />
      </div>

      <ol className="relative space-y-5 border-l border-line pl-6 sm:pl-8">
        {EXPERIENCE.map((role, idx) => {
          const roleKey = `${role.company}-${role.start}`;
          const isCurrent = role.end === 'present';
          const isExpanded = Boolean(expandedKeys[roleKey]);
          const panelId = `exp-panel-${idx}`;
          const triggerId = `exp-trigger-${idx}`;
          const rangeLabel = `${formatYearMonth(role.start)} — ${formatYearMonth(role.end)}`;

          return (
            <m.li
              key={roleKey}
              initial={prefersReduced ? false : { opacity: 0, y: 10 }}
              animate={prefersReduced ? { opacity: 1, y: 0 } : undefined}
              whileInView={prefersReduced ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={
                prefersReduced
                  ? { duration: 0 }
                  : { duration: 0.28, delay: Math.min(idx * 0.04, 0.2), ease: 'easeOut' }
              }
              className="relative"
            >
              {/* Architectural timeline node */}
              <span
                aria-hidden="true"
                className={cn(
                  'absolute top-6 -left-[31px] flex h-3.5 w-3.5 items-center justify-center rounded-full border sm:-left-[39px]',
                  isCurrent
                    ? 'border-signal bg-signal'
                    : 'border-trace bg-background',
                )}
              />

              <article
                className={cn(
                  'hairline rounded-[var(--radius)] bg-card/90 p-5 sm:p-6',
                  isCurrent && 'tick-corners border-signal/50',
                )}
              >
                <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
                  <div>
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs text-muted-foreground">
                      <span className={cn(isCurrent ? 'font-medium text-signal' : 'text-trace')}>
                        {rangeLabel}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="inline-flex items-center gap-1">
                        <MapPin className="h-3 w-3" aria-hidden="true" />
                        {role.location}
                      </span>
                      {isCurrent ? (
                        <span className="rounded-sm border border-ok/40 bg-ok/10 px-1.5 py-0.5 text-[10px] tracking-wider text-ok uppercase">
                          Current
                        </span>
                      ) : null}
                    </div>

                    <h3 className="mt-2 font-display text-lg leading-snug font-semibold text-foreground sm:text-xl">
                      {role.title}
                    </h3>

                    <p className="mt-0.5 text-sm font-medium text-muted-foreground">
                      <span className="text-foreground/90">{role.company}</span>
                      {role.companyNote ? (
                        <span className="font-mono text-xs text-muted-foreground">
                          {' '}
                          ({role.companyNote})
                        </span>
                      ) : null}
                    </p>
                  </div>

                  <button
                    id={triggerId}
                    type="button"
                    aria-expanded={isExpanded}
                    aria-controls={panelId}
                    onClick={() => toggleRole(roleKey)}
                    className="hairline inline-flex shrink-0 items-center gap-2 self-start rounded-[var(--radius)] bg-background px-3 py-1.5 font-mono text-xs text-foreground transition-colors hover:border-signal hover:text-signal"
                  >
                    <span>{isExpanded ? 'Collapse' : 'Details'}</span>
                    <ChevronDown
                      className={cn(
                        'h-3.5 w-3.5 transition-transform duration-200',
                        isExpanded && 'rotate-180',
                      )}
                      aria-hidden="true"
                    />
                  </button>
                </div>

                {/* Collapsible details — kept in DOM so every word is prerendered */}
                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={triggerId}
                  className={cn(
                    'grid transition-[grid-template-rows,opacity] duration-200 ease-out',
                    isExpanded
                      ? 'visible mt-5 grid-rows-[1fr] opacity-100'
                      : 'invisible mt-0 grid-rows-[0fr] opacity-0',
                  )}
                >
                  <div className="overflow-hidden">
                    <div className="space-y-4 border-t border-line/70 pt-4">
                      {role.subRoles && role.subRoles.length > 0 ? (
                        <div className="hairline rounded-sm bg-background/70 px-3.5 py-2.5">
                          <span className="eyebrow block text-[11px] text-muted-foreground">
                            Prior role at {role.company}
                          </span>
                          <ul className="mt-1.5 space-y-1">
                            {role.subRoles.map((sub) => (
                              <li
                                key={`${sub.title}-${sub.start}`}
                                className="flex flex-wrap items-center justify-between gap-2 text-sm text-foreground"
                              >
                                <span className="font-medium">↳ {sub.title}</span>
                                <span className="font-mono text-xs text-muted-foreground">
                                  {formatYearMonth(sub.start)} — {formatYearMonth(sub.end)}
                                </span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      ) : null}

                      <ul className="space-y-2 text-sm leading-relaxed text-foreground/90">
                        {role.highlights.map((highlight) => (
                          <li key={highlight} className="flex items-start gap-2.5">
                            <span
                              aria-hidden="true"
                              className="mt-2 h-1.5 w-1.5 shrink-0 bg-trace"
                            />
                            <span>{highlight}</span>
                          </li>
                        ))}
                      </ul>

                      {role.caseStudySlugs && role.caseStudySlugs.length > 0 ? (
                        <div className="border-t border-line/70 pt-3">
                          <span className="eyebrow mb-2 block text-[11px] text-muted-foreground">
                            Related case studies
                          </span>
                          <div className="flex flex-wrap gap-2">
                            {role.caseStudySlugs.map((slug) => (
                              <a
                                key={slug}
                                href={`#work-${slug}`}
                                className="hairline inline-flex items-center gap-1.5 rounded-sm bg-background px-2.5 py-1 font-mono text-xs text-trace transition-colors hover:border-signal hover:text-signal"
                              >
                                <span>{CASE_STUDY_TITLE_MAP[slug] ?? slug}</span>
                                <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                              </a>
                            ))}
                          </div>
                        </div>
                      ) : null}
                    </div>
                  </div>
                </div>
              </article>
            </m.li>
          );
        })}
      </ol>
    </Section>
  );
}
