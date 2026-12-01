import { SKILL_GROUPS } from '@/data';
import Section from '@/components/layout/section';
import Reveal from '@/components/sections/reveal';

export default function Toolbox() {
  return (
    <Section
      id="toolbox"
      index="07"
      eyebrow="TOOLBOX"
      title="Technical capabilities"
      lede="Structured by architectural layer — from micro-frontend foundations and agentic AI workflows to backend data stores, identity, and delivery automation."
    >
      <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
        {SKILL_GROUPS.map((group, idx) => {
          const layerCode = `L-0${idx + 1}`;

          return (
            <Reveal
              key={group.id}
              as="article"
              delayMs={Math.min(idx * 40, 200)}
              className="hairline tick-corners flex flex-col rounded-[var(--radius)] bg-card/90 p-5"
            >
              <header className="mb-4 border-b border-line pb-3">
                <div className="mb-1.5 flex items-center justify-between font-mono text-[11px] text-muted-foreground">
                  <span className="font-medium text-signal">{layerCode}</span>
                  <span>{String(group.items.length).padStart(2, '0')} ITEMS</span>
                </div>
                <h3 className="font-display text-base leading-snug font-semibold text-foreground">
                  {group.label}
                </h3>
              </header>

              <ul className="divide-y divide-line/60 text-sm text-foreground/90">
                {group.items.map((item, itemIdx) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 py-2 first:pt-0 last:pb-0"
                  >
                    <span
                      aria-hidden="true"
                      className="mt-0.5 shrink-0 font-mono text-[11px] text-trace"
                    >
                      {String(itemIdx + 1).padStart(2, '0')}
                    </span>
                    <span className="leading-snug">{item}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
          );
        })}
      </div>
    </Section>
  );
}
