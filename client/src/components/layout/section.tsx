import type React from 'react';
import type { SectionId } from '@/data/types';
import { cn } from '@/lib/utils';

export interface SectionProps {
  id: SectionId;
  index: string;
  eyebrow: string;
  title: string;
  lede?: string;
  children: React.ReactNode;
  className?: string;
}

export default function Section({
  id,
  index,
  eyebrow,
  title,
  lede,
  children,
  className,
}: SectionProps): React.JSX.Element {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className={cn(
        'scroll-mt-20 border-t border-line py-16 sm:py-20 lg:py-24',
        className,
      )}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <header className="mb-10 max-w-3xl sm:mb-12">
          <div className="mb-3 flex items-center gap-3">
            <span className="eyebrow text-signal">
              {index} — {eyebrow}
            </span>
            <span aria-hidden="true" className="h-px max-w-16 flex-1 bg-line" />
          </div>
          <h2
            id={`${id}-title`}
            className="font-display text-[length:var(--text-section)] leading-[1.15] font-semibold tracking-tight text-foreground"
          >
            {title}
          </h2>
          {lede ? (
            <p className="mt-3 text-base leading-relaxed text-muted-foreground sm:text-lg">
              {lede}
            </p>
          ) : null}
        </header>
        {children}
      </div>
    </section>
  );
}
