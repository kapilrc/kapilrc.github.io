import { Suspense, lazy, useEffect } from 'react';
import type React from 'react';
import { ChevronRight } from 'lucide-react';
import { Link } from 'wouter';
import ZeroTrustAuthShowcase from '@/components/blueprints/zero-trust-auth/zero-trust-auth-showcase';
import SiteFooter from '@/components/layout/site-footer';
import SiteHeader from '@/components/layout/site-header';
import SkipLink from '@/components/layout/skip-link';
import { useCommandPalette } from '@/hooks/use-command-palette';

const CommandPalette = lazy(() => import('@/components/command-palette'));

const BP01_TITLE = 'BP-01: Zero-Trust Frontend Auth & RBAC | Kapil Choudhari';

export default function BlueprintZeroTrustAuthPage(): React.JSX.Element {
  const {
    open: commandOpen,
    hasOpened: hasOpenedCommand,
    openPalette,
    handleOpenChange,
    returnFocusRef,
  } = useCommandPalette();

  useEffect(() => {
    document.title = BP01_TITLE;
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
            <ol className="flex flex-wrap items-center gap-1.5 font-mono text-xs text-muted-foreground">
              <li>
                <Link
                  href="/"
                  className="transition-colors hover:text-signal"
                >
                  Portfolio
                </Link>
              </li>
              <li aria-hidden="true">
                <ChevronRight className="h-3.5 w-3.5 text-line" />
              </li>
              <li>
                <Link
                  href="/blueprints"
                  className="transition-colors hover:text-signal"
                >
                  Blueprints
                </Link>
              </li>
              <li aria-hidden="true">
                <ChevronRight className="h-3.5 w-3.5 text-line" />
              </li>
              <li aria-current="page" className="text-foreground">
                BP-01
              </li>
            </ol>

            <span className="font-mono text-[11px] tracking-widest text-muted-foreground uppercase">
              SHEET // BP-01
            </span>
          </nav>
        </div>

        <ZeroTrustAuthShowcase />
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
