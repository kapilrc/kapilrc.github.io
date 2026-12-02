import { Suspense, lazy, useEffect } from 'react';
import type React from 'react';
import SiteFooter from '@/components/layout/site-footer';
import SiteHeader from '@/components/layout/site-header';
import SkipLink from '@/components/layout/skip-link';
import Hero from '@/components/sections/hero';
import Pillars from '@/components/sections/pillars';
import { useShowcase } from '@/contexts/showcase-context';
import { NAV_SECTIONS, NAV_SECTIONS_V1 } from '@/data';
import { useActiveSection } from '@/hooks/use-active-section';
import { useCommandPalette } from '@/hooks/use-command-palette';

const CaseStudies = lazy(() => import('@/components/sections/case-studies'));
const ArchitectureLab = lazy(
  () => import('@/components/lab/architecture-lab'),
);
const BelowFoldV2 = lazy(() => import('@/pages/below-fold-v2'));
const ShowcaseV1Host = lazy(() => import('@/pages/showcase-v1-host'));
const CommandPalette = lazy(() => import('@/components/command-palette'));

const SECTION_IDS_V2 = NAV_SECTIONS.map((section) => section.id);
const SECTION_IDS_V1 = NAV_SECTIONS_V1.map((section) => section.id);
const HOME_TITLE =
  'Kapil Choudhari | Principal Technical Architect: Web Platforms, Full-Stack & Agentic Systems';

function SectionPlaceholder({ label }: { label: string }) {
  return (
    <section
      aria-label={label}
      className="border-t border-line py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="hairline rounded-md bg-card/50 px-6 py-12 text-center font-mono text-xs tracking-widest text-muted-foreground uppercase">
          Loading {label}...
        </div>
      </div>
    </section>
  );
}

export default function Home(): React.JSX.Element {
  const { version } = useShowcase();
  const activeSectionIds = version === 'v1' ? SECTION_IDS_V1 : SECTION_IDS_V2;
  const activeSection = useActiveSection(activeSectionIds);
  const {
    open: commandOpen,
    hasOpened: hasOpenedCommand,
    openPalette,
    handleOpenChange,
    returnFocusRef,
  } = useCommandPalette();

  useEffect(() => {
    document.title = HOME_TITLE;
  }, []);

  return (
    <div className="min-h-screen bg-background bg-grid text-foreground">
      <SkipLink />
      <SiteHeader
        activeSection={activeSection}
        onOpenCommandPalette={openPalette}
      />

      <main id="main" className="relative">
        {version === 'v1' ? (
          <Suspense
            fallback={
              <SectionPlaceholder label="v1 Blueprint Dossier showcase" />
            }
          >
            <ShowcaseV1Host onOpenCommandPalette={openPalette} />
          </Suspense>
        ) : (
          <>
            <Hero onOpenCommandPalette={openPalette} />
            <Pillars />
            <Suspense fallback={<SectionPlaceholder label="case studies" />}>
              <CaseStudies />
            </Suspense>
            <Suspense
              fallback={<SectionPlaceholder label="Architecture Lab" />}
            >
              <ArchitectureLab />
            </Suspense>
            <Suspense
              fallback={<SectionPlaceholder label="portfolio sections" />}
            >
              <BelowFoldV2 />
            </Suspense>
          </>
        )}
      </main>

      <SiteFooter />

      {hasOpenedCommand ? (
        <Suspense fallback={null}>
          <CommandPalette
            open={commandOpen}
            onOpenChange={handleOpenChange}
            returnFocusRef={returnFocusRef}
          />
        </Suspense>
      ) : null}
    </div>
  );
}
