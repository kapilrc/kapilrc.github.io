import { useCallback, useEffect, useRef, useState } from 'react';

function isEditableTarget(target: EventTarget | null): boolean {
  if (!(target instanceof HTMLElement)) return false;
  const tag = target.tagName;
  if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return true;
  return target.isContentEditable;
}

/**
 * Lightweight eager hook for global ⌘K / Ctrl+K / '/' command palette triggers.
 * Keeps `cmdk` and Radix Dialog completely out of the initial entry bundle
 * until the user opens the palette for the first time.
 */
export function useCommandPalette() {
  const [open, setOpen] = useState(false);
  const [hasOpened, setHasOpened] = useState(false);
  const returnFocusRef = useRef<HTMLElement | null>(null);

  const openPalette = useCallback((trigger?: HTMLElement | null) => {
    if (trigger) {
      returnFocusRef.current = trigger;
    } else if (
      typeof document !== 'undefined' &&
      document.activeElement instanceof HTMLElement &&
      document.activeElement !== document.body
    ) {
      returnFocusRef.current = document.activeElement;
    }
    setHasOpened(true);
    setOpen(true);
  }, []);

  const handleOpenChange = useCallback((nextOpen: boolean) => {
    if (nextOpen) {
      setHasOpened(true);
    }
    setOpen(nextOpen);
  }, []);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (
        (event.metaKey || event.ctrlKey) &&
        event.key.toLowerCase() === 'k'
      ) {
        event.preventDefault();
        if (open) {
          setOpen(false);
        } else {
          openPalette();
        }
        return;
      }

      if (
        event.key === '/' &&
        !event.metaKey &&
        !event.ctrlKey &&
        !event.altKey &&
        !open &&
        !isEditableTarget(event.target)
      ) {
        event.preventDefault();
        openPalette();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [open, openPalette]);

  return {
    open,
    hasOpened,
    openPalette,
    handleOpenChange,
    returnFocusRef,
  };
}
