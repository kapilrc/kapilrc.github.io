import { useState } from 'react';
import type React from 'react';
import { FileDown, Menu, Search } from 'lucide-react';
import { NAV_SECTIONS, PROFILE } from '@/data';
import type { SectionId } from '@/data/types';
import { ThemeToggle } from '@/components/theme-toggle';
import { Button } from '@/components/ui/button';
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet';
import { cn } from '@/lib/utils';

export interface SiteHeaderProps {
  activeSection: SectionId;
  onOpenCommandPalette: (trigger?: HTMLElement | null) => void;
}

export default function SiteHeader({
  activeSection,
  onOpenCommandPalette,
}: SiteHeaderProps): React.JSX.Element {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-background/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
        {/* Brand monogram — real anchor link */}
        <a
          href="#top"
          aria-label={`${PROFILE.name} — Back to top`}
          className="group inline-flex shrink-0 items-center gap-2.5 rounded-md py-1 pr-1"
        >
          <span className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-line bg-card font-mono text-sm font-semibold tracking-tight text-foreground transition-colors group-hover:border-signal group-hover:text-signal">
            KC
          </span>
          <span className="hidden flex-col leading-none sm:flex">
            <span className="font-display text-sm font-semibold tracking-tight text-foreground">
              {PROFILE.name}
            </span>
            <span className="mt-0.5 font-mono text-[10px] tracking-widest text-muted-foreground uppercase">
              REV 4.0 // ARCH
            </span>
          </span>
        </a>

        {/* Primary desktop navigation */}
        <nav
          aria-label="Primary"
          className="hidden items-center gap-0.5 lg:flex xl:gap-1"
        >
          {NAV_SECTIONS.map((section) => {
            const isActive = activeSection === section.id;
            return (
              <a
                key={section.id}
                href={`#${section.id}`}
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
                <span>{section.label}</span>
                {isActive ? (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-2 -bottom-[16px] h-0.5 bg-signal"
                  />
                ) : null}
              </a>
            );
          })}
        </nav>

        {/* Right controls: Command Palette, Theme Toggle, Mobile Menu */}
        <div className="flex shrink-0 items-center gap-2">
          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={(event) => onOpenCommandPalette(event.currentTarget)}
            aria-label="Open command palette"
            aria-keyshortcuts="Meta+K Control+K Slash"
            className="h-9 gap-2 border border-line/80 bg-card/50 px-2.5 font-mono text-xs text-muted-foreground hover:border-signal/60 hover:bg-muted hover:text-foreground"
          >
            <Search aria-hidden="true" className="h-3.5 w-3.5 text-signal" />
            <span className="hidden sm:inline">Jump</span>
            <kbd className="rounded border border-line bg-background px-1.5 py-0.5 font-mono text-[10px] leading-none text-foreground">
              ⌘K
            </kbd>
          </Button>

          <ThemeToggle />

          {/* Accessible mobile menu */}
          <div className="lg:hidden">
            <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
              <SheetTrigger asChild>
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  aria-label="Open navigation menu"
                  aria-expanded={mobileOpen}
                  aria-controls="mobile-nav-drawer"
                  className="h-9 w-9 border border-line/80 bg-card/50 text-foreground hover:border-signal/60 hover:bg-muted"
                >
                  <Menu aria-hidden="true" className="h-4 w-4" />
                </Button>
              </SheetTrigger>
              <SheetContent
                id="mobile-nav-drawer"
                side="right"
                className="flex flex-col justify-between border-l border-line bg-background p-6"
              >
                <div>
                  <SheetHeader className="border-b border-line pb-4 text-left">
                    <SheetTitle className="font-mono text-xs tracking-widest text-signal uppercase">
                      Sheet Index
                    </SheetTitle>
                    <SheetDescription className="text-xs text-muted-foreground">
                      Navigate sections or trigger quick actions.
                    </SheetDescription>
                  </SheetHeader>

                  <nav
                    aria-label="Mobile navigation"
                    className="mt-4 flex flex-col gap-1"
                  >
                    {NAV_SECTIONS.map((section) => {
                      const isActive = activeSection === section.id;
                      return (
                        <a
                          key={section.id}
                          href={`#${section.id}`}
                          aria-current={isActive ? 'location' : undefined}
                          onClick={() => setMobileOpen(false)}
                          className={cn(
                            'flex items-center justify-between rounded-md border px-3 py-2.5 text-sm font-medium transition-colors',
                            isActive
                              ? 'border-signal/60 bg-card text-signal'
                              : 'border-transparent text-foreground hover:border-line hover:bg-card/60',
                          )}
                        >
                          <span className="flex items-center gap-3">
                            <span
                              aria-hidden="true"
                              className="font-mono text-xs text-muted-foreground"
                            >
                              {section.index}
                            </span>
                            <span>{section.label}</span>
                          </span>
                          {isActive ? (
                            <span
                              aria-hidden="true"
                              className="h-1.5 w-1.5 rounded-full bg-signal"
                            />
                          ) : null}
                        </a>
                      );
                    })}
                  </nav>
                </div>

                <div className="flex flex-col gap-2 border-t border-line pt-4">
                  <Button
                    type="button"
                    variant="outline"
                    className="w-full justify-between border-line font-mono text-xs"
                    onClick={() => {
                      setMobileOpen(false);
                      onOpenCommandPalette();
                    }}
                  >
                    <span className="inline-flex items-center gap-2">
                      <Search aria-hidden="true" className="h-3.5 w-3.5" />
                      Command palette
                    </span>
                    <kbd className="rounded border border-line bg-card px-1.5 py-0.5 text-[10px]">
                      ⌘K
                    </kbd>
                  </Button>

                  <Button
                    asChild
                    className="w-full justify-center gap-2 bg-signal text-signal-foreground hover:bg-signal/90"
                  >
                    <a
                      href={PROFILE.resumeUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => setMobileOpen(false)}
                    >
                      <FileDown aria-hidden="true" className="h-4 w-4" />
                      Download Résumé (PDF)
                    </a>
                  </Button>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  );
}
