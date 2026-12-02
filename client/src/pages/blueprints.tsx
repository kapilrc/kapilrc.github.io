import { Suspense, lazy, useEffect } from 'react';
import type React from 'react';
import { ArrowLeft } from 'lucide-react';
import { Link } from 'wouter';
import BlueprintsHub from '@/components/blueprints/blueprints-hub';
import SiteFooter from '@/components/layout/site-footer';
import SiteHeader from '@/components/layout/site-header';
import SkipLink from '@/components/layout/skip-link';
import { useCommandPalette } from '@/hooks/use-command-palette';

const CommandPalette = lazy(() => import('@/components/command-palette'));

const BLUEPRINTS_TITLE = 'Reference Architecture Blueprints | Kapil Choudhari';

export default function BlueprintsPage(): React.JSX.Element {
  const {
    open: commandOpen,
    hasOpened: hasOpenedCommand,
    openPalette,
    handleOpenChange,
    returnFocusRef,
  } = useCommandPalette();

  useEffect(() => {
    document.title = BLUEPRINTS_TITLE;
  }, []);

  return (
    <div className="min-h-screen bg-background bg-grid text-foreground">
      <SkipLink />
      <SiteHeader onOpenCommandPalette={openPalette} isSubpage />

      <main id="main" className="relative">
        <div className="mx-auto max-w-6xl px-4 pt-8 sm:px-6 lg:px-8">
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center justify-between gap-3 border-b border-line pb-4"
          >
            <Link
              href="/"
              className="inline-flex items-center gap-2 font-mono text-xs text-muted-foreground transition-colors hover:text-signal"
            >
              <ArrowLeft aria-hidden="true" className="h-3.5 w-3.5" />
              <span>Back to Portfolio</span>
            </Link>
            <span className="font-mono text-[11px] tracking-widest text-muted-foreground uppercase">
              SHEET // /BLUEPRINTS
            </span>
          </nav>
        </div>

        <BlueprintsHub />
      </main>

      <SiteFooter isSubpage />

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
