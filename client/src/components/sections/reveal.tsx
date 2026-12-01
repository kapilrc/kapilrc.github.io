import { useEffect, useRef, useState } from 'react';
import type React from 'react';
import { cn } from '@/lib/utils';

export interface RevealProps {
  as?: 'div' | 'article' | 'li';
  id?: string;
  className?: string;
  delayMs?: number;
  children: React.ReactNode;
}

/**
 * Progressive-enhancement reveal wrapper:
 * - Renders 100% visible (`opacity: 1`, no inline styles) during SSR, with JS disabled,
 *   for above-the-fold elements, and whenever `prefers-reduced-motion: reduce` is active.
 * - Enhances below-the-fold items after hydration using IntersectionObserver + CSS transitions.
 */
export default function Reveal({
  as = 'div',
  id,
  className,
  delayMs = 0,
  children,
}: RevealProps): React.JSX.Element {
  const ref = useRef<HTMLElement | null>(null);
  const [phase, setPhase] = useState<'visible' | 'pending' | 'revealed'>('visible');

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (
      typeof window === 'undefined' ||
      typeof IntersectionObserver === 'undefined' ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }

    const rect = el.getBoundingClientRect();
    if (rect.top <= window.innerHeight * 0.96) {
      return;
    }

    setPhase('pending');

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setPhase('revealed');
          observer.disconnect();
        }
      },
      { threshold: 0.06, rootMargin: '0px 0px -24px 0px' },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const revealClasses =
    phase === 'pending'
      ? 'opacity-0 translate-y-2.5'
      : phase === 'revealed'
        ? 'opacity-100 translate-y-0 transition-[opacity,transform] duration-300 ease-out'
        : undefined;

  const style =
    phase === 'revealed' && delayMs > 0
      ? ({ transitionDelay: `${delayMs}ms` } as React.CSSProperties)
      : undefined;

  if (as === 'article') {
    return (
      <article
        ref={ref as React.RefObject<HTMLElement | null>}
        id={id}
        style={style}
        className={cn(className, revealClasses)}
      >
        {children}
      </article>
    );
  }

  if (as === 'li') {
    return (
      <li
        ref={ref as React.RefObject<HTMLLIElement | null>}
        id={id}
        style={style}
        className={cn(className, revealClasses)}
      >
        {children}
      </li>
    );
  }

  return (
    <div
      ref={ref as React.RefObject<HTMLDivElement | null>}
      id={id}
      style={style}
      className={cn(className, revealClasses)}
    >
      {children}
    </div>
  );
}
