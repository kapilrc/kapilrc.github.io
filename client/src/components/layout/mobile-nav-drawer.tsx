import { useEffect, useRef } from 'react';
import type React from 'react';
import { Check, FileDown, Search, X } from 'lucide-react';
import { PROFILE } from '@/data';
import type { NavSection, SectionId } from '@/data/types';
import { SHOWCASE_OPTIONS, useShowcase } from '@/contexts/showcase-context';
import { cn } from '@/lib/utils';

export interface MobileNavDrawerProps {
  open: boolean;
  onClose: () => void;
  navSections: readonly NavSection[];
  activeSection?: SectionId;
  isSubpage?: boolean;
  onOpenCommandPalette: (trigger?: HTMLElement | null) => void;
  triggerRef: React.RefObject<HTMLButtonElement | null>;
}

export default function MobileNavDrawer({
  open,
  onClose,
  navSections,
  activeSection,
  isSubpage = false,
  onOpenCommandPalette,
  triggerRef,
}: MobileNavDrawerProps): React.JSX.Element | null {
  const { version, setVersion } = useShowcase();
  const drawerRef = useRef<HTMLDivElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const wasOpenRef = useRef(false);

  useEffect(() => {
    if (open) {
      wasOpenRef.current = true;
      const previousOverflow = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
      closeButtonRef.current?.focus();

      const handleKeyDown = (event: KeyboardEvent) => {
        if (event.key === 'Escape') {
          event.preventDefault();
          onClose();
          return;
        }

        if (event.key === 'Tab' && drawerRef.current) {
          const focusables = drawerRef.current.querySelectorAll<HTMLElement>(
            'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
          );
          if (focusables.length === 0) return;
          const first = focusables[0];
          const last = focusables[focusables.length - 1];
          if (event.shiftKey && document.activeElement === first) {
            event.preventDefault();
            last.focus();
          } else if (!event.shiftKey && document.activeElement === last) {
            event.preventDefault();
            first.focus();
          }
        }
      };

      document.addEventListener('keydown', handleKeyDown);
      return () => {
        document.body.style.overflow = previousOverflow;
        document.removeEventListener('keydown', handleKeyDown);
      };
    }

    if (wasOpenRef.current) {
      wasOpenRef.current = false;
      triggerRef.current?.focus();
    }

    return undefined;
  }, [open, onClose, triggerRef]);

  if (!open) {
    return null;
  }

  return (
    <div className="fixed inset-0 z-50 lg:hidden">
      <div
        aria-hidden="true"
        onClick={onClose}
        className="fixed inset-0 bg-background/80 backdrop-blur-sm"
      />
      <div
        ref={drawerRef}
        id="mobile-nav-drawer"
        role="dialog"
        aria-modal="true"
        aria-labelledby="mobile-nav-title"
        className="fixed inset-y-0 right-0 flex w-4/5 max-w-sm flex-col justify-between overflow-y-auto border-l border-line bg-background p-6 shadow-2xl"
      >
        <div>
          <div className="flex items-start justify-between border-b border-line pb-4">
            <div>
              <h2
                id="mobile-nav-title"
                className="font-mono text-xs font-semibold tracking-widest text-signal uppercase"
              >
                Sheet Index
              </h2>
              <p className="mt-1 text-xs text-muted-foreground">
                Navigate sections or switch showcase edition.
              </p>
            </div>
            <button
              ref={closeButtonRef}
              type="button"
              onClick={onClose}
              aria-label="Close navigation menu"
              className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-line/80 bg-card/50 text-muted-foreground transition-colors hover:border-signal/60 hover:text-foreground"
            >
              <X aria-hidden="true" className="h-4 w-4" />
            </button>
          </div>

          <div className="mt-4 border-b border-line pb-4">
            <p className="mb-2 font-mono text-[10px] font-medium tracking-widest text-muted-foreground uppercase">
              Showcase Edition
            </p>
            <div className="grid grid-cols-2 gap-1.5" role="radiogroup" aria-label="Showcase editions">
              {SHOWCASE_OPTIONS.map((option) => {
                const isSelected = option.version === version;
                return (
                  <button
                    key={option.version}
                    type="button"
                    role="radio"
                    aria-checked={isSelected}
                    onClick={() => {
                      onClose();
                      setVersion(option.version);
                    }}
                    className={cn(
                      'inline-flex items-center justify-center gap-1.5 rounded-md border px-2.5 py-2 font-mono text-xs font-medium transition-colors',
                      isSelected
                        ? 'border-signal bg-card text-signal'
                        : 'border-line bg-card/40 text-muted-foreground hover:text-foreground',
                    )}
                  >
                    {isSelected ? (
                      <Check aria-hidden="true" className="h-3 w-3" />
                    ) : null}
                    <span>{option.shortLabel}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <nav
            aria-label="Mobile navigation"
            className="mt-4 flex flex-col gap-1"
          >
            {navSections.map((section) => {
              const isActive = !isSubpage && activeSection === section.id;
              const href = isSubpage ? `/#${section.id}` : `#${section.id}`;
              return (
                <a
                  key={section.id}
                  href={href}
                  aria-current={isActive ? 'location' : undefined}
                  onClick={onClose}
                  className={cn(
                    'flex items-center justify-between rounded-md border px-3 py-2 text-sm font-medium transition-colors',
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

        <div className="mt-6 flex flex-col gap-2 border-t border-line pt-4">
          <button
            type="button"
            className="inline-flex h-10 w-full items-center justify-between rounded-md border border-line bg-card/50 px-3 font-mono text-xs text-foreground transition-colors hover:border-signal/60 hover:bg-muted"
            onClick={() => {
              onClose();
              onOpenCommandPalette(triggerRef.current);
            }}
          >
            <span className="inline-flex items-center gap-2">
              <Search aria-hidden="true" className="h-3.5 w-3.5 text-signal" />
              Command palette
            </span>
            <kbd className="rounded border border-line bg-background px-1.5 py-0.5 text-[10px]">
              ⌘K
            </kbd>
          </button>

          <a
            href={PROFILE.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={onClose}
            className="inline-flex h-10 w-full items-center justify-center gap-2 rounded-md bg-signal px-4 text-sm font-medium text-signal-foreground transition-colors hover:bg-signal/90"
          >
            <FileDown aria-hidden="true" className="h-4 w-4" />
            Download Résumé (PDF)
          </a>
        </div>
      </div>
    </div>
  );
}
