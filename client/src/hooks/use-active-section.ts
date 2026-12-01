import { useEffect, useState } from 'react';
import type { SectionId } from '@/data/types';

/**
 * Tracks the currently visible section using IntersectionObserver.
 * SSR-safe: returns the first section id during server render and initial hydration.
 */
export function useActiveSection(sectionIds: readonly SectionId[]): SectionId {
  const [activeId, setActiveId] = useState<SectionId>(sectionIds[0] ?? 'top');

  useEffect(() => {
    if (typeof window === 'undefined' || sectionIds.length === 0) {
      return;
    }

    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) {
      return;
    }

    const visibleRatios = new Map<SectionId, number>();

    const updateActive = () => {
      if (window.scrollY < 80) {
        setActiveId(sectionIds[0]);
        return;
      }

      const nearBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 40;
      if (nearBottom) {
        setActiveId(sectionIds[sectionIds.length - 1]);
        return;
      }

      let bestId: SectionId | null = null;
      let bestRatio = 0;

      for (const id of sectionIds) {
        const ratio = visibleRatios.get(id) ?? 0;
        if (ratio > bestRatio) {
          bestRatio = ratio;
          bestId = id;
        }
      }

      if (bestId) {
        setActiveId(bestId);
      }
    };

    if (typeof IntersectionObserver !== 'undefined') {
      const observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            const id = entry.target.id as SectionId;
            visibleRatios.set(
              id,
              entry.isIntersecting ? entry.intersectionRatio : 0,
            );
          }
          updateActive();
        },
        {
          rootMargin: '-20% 0px -55% 0px',
          threshold: [0, 0.15, 0.35, 0.6],
        },
      );

      for (const el of elements) {
        observer.observe(el);
      }

      const handleScroll = () => {
        if (
          window.scrollY < 80 ||
          window.innerHeight + window.scrollY >=
            document.documentElement.scrollHeight - 40
        ) {
          updateActive();
        }
      };

      window.addEventListener('scroll', handleScroll, { passive: true });

      return () => {
        observer.disconnect();
        window.removeEventListener('scroll', handleScroll);
      };
    }

    return undefined;
  }, [sectionIds]);

  return activeId;
}
