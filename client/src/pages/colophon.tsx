import { Suspense, lazy, useEffect, useState } from 'react';
import type React from 'react';
import { ArrowLeft } from 'lucide-react';
import { Link } from 'wouter';
import ColophonContent from '@/components/colophon/colophon-content';
import SiteFooter from '@/components/layout/site-footer';
import SiteHeader from '@/components/layout/site-header';
import SkipLink from '@/components/layout/skip-link';
import { useCommandPalette } from '@/hooks/use-command-palette';
import {
  fetchBuildStats,
  readInitialBuildStats,
  type BuildStats,
} from '@/lib/build-stats';

const CommandPalette = lazy(() => import('@/components/command-palette'));

const COLOPHON_TITLE =
  'Under the Hood | Kapil Choudhari: Site Architecture, Tokens & Bundle Stats';

export default function ColophonPage(): React.JSX.Element {
  const [stats, setStats] = useState<BuildStats>(() => readInitialBuildStats());
  const {
    open: commandOpen,
    hasOpened: hasOpenedCommand,
    openPalette,
    handleOpenChange,
    returnFocusRef,
  } = useCommandPalette();

  useEffect(() => {
    document.title = COLOPHON_TITLE;
  }, []);

  useEffect(() => {
    if (!stats.isDevPlaceholder) {
      return;
    }

    let cancelled = false;
    void fetchBuildStats().then((loaded) => {
      if (!cancelled) {
        setStats(loaded);
      }
    });

    return () => {
      cancelled = true;
    };
  }, [stats.isDevPlaceholder]);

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
              SHEET // /COLOPHON
            </span>
          </nav>
        </div>

        <ColophonContent stats={stats} />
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
