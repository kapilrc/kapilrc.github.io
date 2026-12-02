import type React from 'react';
import { ChevronDown } from 'lucide-react';
import { SCHEMA_ADRS } from '@/data/blueprint-schema-ui';

export default function SchemaAdrPanel(): React.JSX.Element {
  return (
    <section
      aria-labelledby="bp02-adr-title"
      className="border-t border-line pt-10 sm:pt-12"
    >
      <div className="mb-6 max-w-3xl">
        <div className="mb-2 flex items-center gap-3">
          <span className="eyebrow text-signal">
            PLATE 03 / ARCHITECTURE DECISION RECORDS
          </span>
          <span aria-hidden="true" className="h-px max-w-16 flex-1 bg-line" />
        </div>
        <h2
          id="bp02-adr-title"
          className="font-display text-2xl font-semibold tracking-tight text-foreground sm:text-3xl"
        >
          Schema Engine Trade-Offs (ADR-01 to ADR-04)
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground sm:text-base">
          Governance decisions ensuring dynamic CMS and form rendering stays
          safe under enterprise CSP policies, resilient to schema drift, and
          clean for analytics exports.
        </p>
      </div>

      <div className="space-y-4">
        {SCHEMA_ADRS.map((adr, index) => (
          <details
            key={adr.id}
            open={index === 0}
            className="hairline tick-corners group rounded-[var(--radius)] bg-card/90"
          >
            <summary className="flex cursor-pointer list-none items-start justify-between gap-3 p-4 sm:p-5">
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] tracking-wider uppercase">
                  <span className="text-signal">{adr.code}</span>
                  <span className="rounded-[var(--radius-sm)] border border-ok/40 bg-ok/10 px-1.5 py-0.5 text-[10px] font-medium text-ok">
                    {adr.status}
                  </span>
                </div>
                <h3 className="mt-1.5 font-display text-base font-semibold text-foreground sm:text-lg">
                  {adr.title}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-muted-foreground sm:text-sm">
                  {adr.summary}
                </p>
              </div>
              <ChevronDown
                className="mt-1 h-4 w-4 shrink-0 text-muted-foreground transition-transform group-open:rotate-180"
                aria-hidden="true"
              />
            </summary>

            <div className="border-t border-line px-4 pt-4 pb-5 sm:px-5">
              <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                <div>
                  <h4 className="font-mono text-[11px] font-medium tracking-wider text-trace uppercase">
                    Context
                  </h4>
                  <p className="mt-1.5 text-sm leading-relaxed text-foreground/90">
                    {adr.context}
                  </p>
                </div>

                <div>
                  <h4 className="font-mono text-[11px] font-medium tracking-wider text-trace uppercase">
                    Decision
                  </h4>
                  <p className="mt-1.5 text-sm leading-relaxed text-foreground/90">
                    {adr.decision}
                  </p>
                </div>

                <div className="border-t border-line/70 pt-4">
                  <h4 className="font-mono text-[11px] font-medium tracking-wider text-ok uppercase">
                    Consequences &amp; Invariants
                  </h4>
                  <ul className="mt-2 space-y-1.5 text-xs leading-relaxed text-muted-foreground sm:text-sm">
                    {adr.consequences.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <span
                          aria-hidden="true"
                          className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-ok"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="border-t border-line/70 pt-4">
                  <h4 className="font-mono text-[11px] font-medium tracking-wider text-warn uppercase">
                    Rejected Alternatives
                  </h4>
                  <ul className="mt-2 space-y-2 text-xs leading-relaxed text-muted-foreground sm:text-sm">
                    {adr.rejectedAlternatives.map((alt) => (
                      <li
                        key={alt.option}
                        className="rounded-[var(--radius)] border border-line/70 bg-background/70 p-2.5"
                      >
                        <strong className="block font-medium text-foreground">
                          {alt.option}
                        </strong>
                        <span className="mt-0.5 block">{alt.reason}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </details>
        ))}
      </div>
    </section>
  );
}
