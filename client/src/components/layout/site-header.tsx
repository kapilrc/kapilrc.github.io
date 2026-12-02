import { Suspense, lazy, useCallback, useRef, useState } from 'react';
import type React from 'react';
import { Menu, Search } from 'lucide-react';
import { Link, useLocation } from 'wouter';
import { NAV_SECTIONS, NAV_SECTIONS_V1, PROFILE } from '@/data';
import type { NavSection, SectionId } from '@/data/types';
import { useShowcase } from '@/contexts/showcase-context';
import { ThemeToggle } from '@/components/theme-toggle';
import { cn } from '@/lib/utils';

const MobileNavDrawer = lazy(() => import('./mobile-nav-drawer'));

export interface SiteHeaderProps {
  activeSection?: SectionId;
  onOpenCommandPalette: (trigger?: HTMLElement | null) => void;
  navSections?: readonly NavSection[];
  isSubpage?: boolean;
}

export default function SiteHeader({
  activeSection,
  onOpenCommandPalette,
  navSections,
  isSubpage = false,
}: SiteHeaderProps): React.JSX.Element {
  const { version } = useShowcase();
  const [location] = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [hasOpenedMobile, setHasOpenedMobile] = useState(false);
  const mobileTriggerRef = useRef<HTMLButtonElement | null>(null);

  const sections =
    navSections ?? (version === 'v1' ? NAV_SECTIONS_V1 : NAV_SECTIONS);
  const desktopSections = sections.filter(
    (section) => section.showInDesktopNav !== false,
  );
  const isBlueprintsActive = location.startsWith('/blueprints');

  const openMobileMenu = () => {
    setHasOpenedMobile(true);
    setMobileOpen(true);
  };

  const closeMobileMenu = useCallback(() => {
    setMobileOpen(false);
  }, []);

  const brandContent = (
    <>
      <span className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-line bg-card font-mono text-sm font-semibold tracking-tight text-foreground transition-colors group-hover:border-signal group-hover:text-signal">
        KC
      </span>
      <span className="hidden flex-col leading-none sm:flex">
        <span className="font-display text-sm font-semibold tracking-tight text-foreground">
          {PROFILE.name}
        </span>
        <span className="mt-0.5 font-mono text-[10px] tracking-widest text-muted-foreground uppercase">
          PRINCIPAL ARCHITECT
        </span>
      </span>
    </>
  );

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-background/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-2 px-4 sm:gap-3 sm:px-6 lg:px-8">
        {/* Brand monogram — real anchor link */}
        {isSubpage ? (
          <Link
            href="/"
            aria-label={`${PROFILE.name} — Home`}
            className="group inline-flex shrink-0 items-center gap-2.5 rounded-md py-1 pr-1"
          >
            {brandContent}
          </Link>
        ) : (
          <a
            href="#top"
            aria-label={`${PROFILE.name} — Back to top`}
            className="group inline-flex shrink-0 items-center gap-2.5 rounded-md py-1 pr-1"
          >
            {brandContent}
          </a>
        )}

        {/* Primary desktop navigation (concise links fit cleanly at 1024px & 1280px) */}
        <nav
          aria-label="Primary"
          className="hidden items-center gap-0.5 lg:flex xl:gap-1"
        >
          {desktopSections.map((section) => {
            const isActive = !isSubpage && activeSection === section.id;
            const href = isSubpage ? `/#${section.id}` : `#${section.id}`;
            return (
              <a
                key={section.id}
                href={href}
                aria-current={isActive ? 'location' : undefined}
                className={cn(
                  'relative inline-flex items-center gap-1.5 rounded-md px-2 py-1.5 text-xs font-medium whitespace-nowrap transition-colors xl:px-2.5 xl:text-sm',
                  isActive
                    ? 'text-signal'
                    : 'text-muted-foreground hover:bg-muted/70 hover:text-foreground',
                )}
              >
                <span
                  aria-hidden="true"
                  className={cn(
                    'hidden font-mono text-[10px] xl:inline',
                    isActive ? 'text-signal' : 'text-muted-foreground/75',
                  )}
                >
                  {section.index}
                </span>
                <span>{section.shortLabel ?? section.label}</span>
                {isActive ? (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-2 -bottom-[16px] h-0.5 bg-signal"
                  />
                ) : null}
              </a>
            );
          })}

          <span
            aria-hidden="true"
            className="mx-1 h-4 w-px bg-line/80"
          />

          <Link
            href="/blueprints"
            aria-current={isBlueprintsActive ? 'page' : undefined}
            className={cn(
              'relative inline-flex items-center gap-1.5 rounded-md px-2 py-1.5 text-xs font-medium whitespace-nowrap transition-colors xl:px-2.5 xl:text-sm',
              isBlueprintsActive
                ? 'text-signal'
                : 'text-muted-foreground hover:bg-muted/70 hover:text-foreground',
            )}
          >
            <span
              aria-hidden="true"
              className={cn(
                'hidden font-mono text-[10px] xl:inline',
                isBlueprintsActive ? 'text-signal' : 'text-trace',
              )}
            >
              BP
            </span>
            <span>Blueprints</span>
            {isBlueprintsActive ? (
              <span
                aria-hidden="true"
                className="absolute inset-x-2 -bottom-[16px] h-0.5 bg-signal"
              />
            ) : null}
          </Link>
        </nav>

        {/* Right controls: Command Palette, Theme Toggle, Mobile Menu */}
        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
          <button
            type="button"
            onClick={(event) => onOpenCommandPalette(event.currentTarget)}
            aria-label="Open command palette"
            aria-keyshortcuts="Meta+K Control+K Slash"
            className="inline-flex h-9 items-center gap-2 rounded-md border border-line/80 bg-card/50 px-2.5 font-mono text-xs text-muted-foreground transition-colors hover:border-signal/60 hover:bg-muted hover:text-foreground"
          >
            <Search aria-hidden="true" className="h-3.5 w-3.5 text-signal" />
            <span className="hidden sm:inline">Jump</span>
            <kbd className="rounded border border-line bg-background px-1.5 py-0.5 font-mono text-[10px] leading-none text-foreground">
              ⌘K
            </kbd>
          </button>

          <ThemeToggle />

          {/* Lazy-mounted accessible mobile drawer */}
          <div className="lg:hidden">
            <button
              ref={mobileTriggerRef}
              type="button"
              onClick={openMobileMenu}
              aria-label="Open navigation menu"
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-drawer"
              className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-line/80 bg-card/50 text-foreground transition-colors hover:border-signal/60 hover:bg-muted"
            >
              <Menu aria-hidden="true" className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>

      {hasOpenedMobile ? (
        <Suspense fallback={null}>
          <MobileNavDrawer
            open={mobileOpen}
            onClose={closeMobileMenu}
            navSections={sections}
            activeSection={activeSection}
            isSubpage={isSubpage}
            onOpenCommandPalette={onOpenCommandPalette}
            triggerRef={mobileTriggerRef}
          />
        </Suspense>
      ) : null}
    </header>
  );
}
