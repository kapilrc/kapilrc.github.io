import { useEffect, useId, useRef, useState } from 'react';
import type React from 'react';
import { Check, ChevronDown } from 'lucide-react';
import {
  SHOWCASE_OPTIONS,
  useShowcase,
  type ShowcaseVersion,
} from '@/contexts/showcase-context';
import { cn } from '@/lib/utils';

export default function ShowcaseSwitcher(): React.JSX.Element {
  const { version, setVersion } = useShowcase();
  const [open, setOpen] = useState(false);
  const menuId = useId();
  const containerRef = useRef<HTMLDivElement | null>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const itemRefs = useRef<Array<HTMLButtonElement | null>>([]);

  useEffect(() => {
    if (!open) return;

    const handlePointerDown = (event: PointerEvent) => {
      if (
        containerRef.current &&
        event.target instanceof Node &&
        !containerRef.current.contains(event.target)
      ) {
        setOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        setOpen(false);
        triggerRef.current?.focus();
      }
    };

    document.addEventListener('pointerdown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('pointerdown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [open]);

  const focusOption = (index: number) => {
    const clamped =
      (index + SHOWCASE_OPTIONS.length) % SHOWCASE_OPTIONS.length;
    window.requestAnimationFrame(() => {
      itemRefs.current[clamped]?.focus();
    });
  };

  const openMenuAt = (index: number) => {
    setOpen(true);
    focusOption(index);
  };

  const handleTriggerKeyDown = (
    event: React.KeyboardEvent<HTMLButtonElement>,
  ) => {
    if (event.key === 'ArrowDown' || event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      const activeIdx = SHOWCASE_OPTIONS.findIndex(
        (opt) => opt.version === version,
      );
      openMenuAt(activeIdx >= 0 ? activeIdx : 0);
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      openMenuAt(SHOWCASE_OPTIONS.length - 1);
    }
  };

  const handleOptionKeyDown = (
    event: React.KeyboardEvent<HTMLButtonElement>,
    index: number,
  ) => {
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      focusOption(index + 1);
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      focusOption(index - 1);
    } else if (event.key === 'Home') {
      event.preventDefault();
      focusOption(0);
    } else if (event.key === 'End') {
      event.preventDefault();
      focusOption(SHOWCASE_OPTIONS.length - 1);
    } else if (event.key === 'Tab') {
      setOpen(false);
    }
  };

  const handleSelect = (next: ShowcaseVersion) => {
    setOpen(false);
    setVersion(next);
    triggerRef.current?.focus();
  };

  const activeOption =
    SHOWCASE_OPTIONS.find((opt) => opt.version === version) ??
    SHOWCASE_OPTIONS[0];

  return (
    <div ref={containerRef} className="relative">
      <button
        ref={triggerRef}
        type="button"
        aria-haspopup="menu"
        aria-expanded={open}
        aria-controls={open ? menuId : undefined}
        aria-label={`Switch showcase edition (current: ${activeOption.label})`}
        onClick={() => setOpen((prev) => !prev)}
        onKeyDown={handleTriggerKeyDown}
        className={cn(
          'inline-flex h-9 items-center gap-1.5 rounded-md border px-2 font-mono text-xs font-medium transition-colors',
          open
            ? 'border-signal bg-card text-foreground'
            : 'border-line/80 bg-card/50 text-foreground hover:border-signal/60 hover:bg-muted',
        )}
      >
        <span
          aria-hidden="true"
          className="h-1.5 w-1.5 rounded-full bg-signal"
        />
        <span>{activeOption.shortLabel}</span>
        <ChevronDown
          aria-hidden="true"
          className={cn(
            'h-3.5 w-3.5 text-muted-foreground transition-transform',
            open && 'rotate-180 text-signal',
          )}
        />
      </button>

      {open ? (
        <div
          id={menuId}
          role="menu"
          aria-label="Showcase editions"
          className="absolute right-0 mt-2 w-64 rounded-md border border-line bg-popover p-1.5 shadow-xl"
        >
          <div className="px-2.5 py-1.5 font-mono text-[10px] font-medium tracking-widest text-muted-foreground uppercase">
            Showcase Edition
          </div>
          {SHOWCASE_OPTIONS.map((option, index) => {
            const isSelected = option.version === version;
            return (
              <button
                key={option.version}
                ref={(el) => {
                  itemRefs.current[index] = el;
                }}
                type="button"
                role="menuitemradio"
                aria-checked={isSelected}
                onClick={() => handleSelect(option.version)}
                onKeyDown={(event) => handleOptionKeyDown(event, index)}
                className={cn(
                  'flex w-full items-start gap-2.5 rounded-sm px-2.5 py-2 text-left transition-colors',
                  isSelected
                    ? 'bg-accent text-accent-foreground'
                    : 'text-foreground hover:bg-muted/80',
                )}
              >
                <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center">
                  {isSelected ? (
                    <Check aria-hidden="true" className="h-3.5 w-3.5 text-signal" />
                  ) : null}
                </span>
                <span className="flex min-w-0 flex-1 flex-col">
                  <span className="font-mono text-xs font-semibold text-foreground">
                    {option.label}
                  </span>
                  <span className="mt-0.5 text-[11px] leading-snug text-muted-foreground">
                    {option.description}
                  </span>
                </span>
              </button>
            );
          })}
        </div>
      ) : null}
    </div>
  );
}
