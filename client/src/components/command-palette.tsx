import { useCallback, useEffect, useRef } from 'react';
import type React from 'react';
import {
  ArrowRight,
  Code2,
  Copy,
  FileDown,
  FolderGit2,
  Linkedin,
  Moon,
  Sun,
} from 'lucide-react';
import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
  CommandShortcut,
} from '@/components/ui/command';
import { CASE_STUDIES, NAV_SECTIONS, PROFILE } from '@/data';
import { useTheme } from '@/contexts/theme-context';
import { useToast } from '@/hooks/use-toast';

const SOURCE_REPO_URL = 'https://github.com/kapilrc/kapilrc.github.io';

export interface CommandPaletteProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  returnFocusRef?: React.MutableRefObject<HTMLElement | null>;
}

function isEditableTarget(target: EventTarget | null): boolean {
  if (!(target instanceof HTMLElement)) return false;
  const tag = target.tagName;
  if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return true;
  return target.isContentEditable;
}

export default function CommandPalette({
  open,
  onOpenChange,
  returnFocusRef,
}: CommandPaletteProps): React.JSX.Element {
  const { theme, toggleTheme } = useTheme();
  const { toast } = useToast();
  const internalFocusRef = useRef<HTMLElement | null>(null);
  const skipFocusRestoreRef = useRef(false);

  const captureFocusTarget = useCallback(() => {
    const active =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null;
    if (active && active !== document.body) {
      if (returnFocusRef) {
        returnFocusRef.current = active;
      }
      internalFocusRef.current = active;
    }
  }, [returnFocusRef]);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (
        (event.metaKey || event.ctrlKey) &&
        event.key.toLowerCase() === 'k'
      ) {
        event.preventDefault();
        if (!open) {
          captureFocusTarget();
        }
        onOpenChange(!open);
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
        captureFocusTarget();
        onOpenChange(true);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [open, onOpenChange, captureFocusTarget]);

  const handleCloseAutoFocus = useCallback(
    (event: Event) => {
      if (skipFocusRestoreRef.current) {
        skipFocusRestoreRef.current = false;
        return;
      }

      const target = returnFocusRef?.current ?? internalFocusRef.current;
      if (target && document.contains(target)) {
        event.preventDefault();
        target.focus();
      }
    },
    [returnFocusRef],
  );

  const navigateToHash = useCallback(
    (hash: string) => {
      skipFocusRestoreRef.current = true;
      onOpenChange(false);
      const id = hash.replace(/^#/, '');
      window.setTimeout(() => {
        window.history.replaceState(null, '', `#${id}`);
        try {
          window.dispatchEvent(new HashChangeEvent('hashchange'));
        } catch {
          window.dispatchEvent(new Event('hashchange'));
        }

        window.requestAnimationFrame(() => {
          const element = document.getElementById(id);
          if (element) {
            const prefersReduced = window.matchMedia(
              '(prefers-reduced-motion: reduce)',
            ).matches;
            element.scrollIntoView({
              behavior: prefersReduced ? 'auto' : 'smooth',
              block: 'start',
            });
          }
        });
      }, 60);
    },
    [onOpenChange],
  );

  const openExternal = useCallback(
    (url: string) => {
      onOpenChange(false);
      window.open(url, '_blank', 'noopener,noreferrer');
    },
    [onOpenChange],
  );

  const copyEmail = useCallback(async () => {
    onOpenChange(false);
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      toast({
        title: 'Email copied',
        description: PROFILE.email,
      });
    } catch {
      toast({
        title: 'Email address',
        description: PROFILE.email,
      });
    }
  }, [onOpenChange, toast]);

  const handleToggleTheme = useCallback(() => {
    onOpenChange(false);
    toggleTheme();
  }, [onOpenChange, toggleTheme]);

  return (
    <CommandDialog
      open={open}
      onOpenChange={onOpenChange}
      onCloseAutoFocus={handleCloseAutoFocus}
      title="Command palette"
      description="Navigate sections, jump to case studies, or run quick actions."
    >
      <CommandInput placeholder="Jump to section, case study, or action..." />
      <CommandList className="max-h-[360px]">
        <CommandEmpty className="py-8 text-center font-mono text-xs text-muted-foreground">
          No matching section, case study, or action.
        </CommandEmpty>

        <CommandGroup heading="Navigate">
          {NAV_SECTIONS.map((section) => (
            <CommandItem
              key={section.id}
              value={`${section.index} ${section.label} ${section.id}`}
              onSelect={() => navigateToHash(`#${section.id}`)}
            >
              <ArrowRight
                aria-hidden="true"
                className="text-muted-foreground"
              />
              <span>{section.label}</span>
              <CommandShortcut className="font-mono">
                {section.index}
              </CommandShortcut>
            </CommandItem>
          ))}
        </CommandGroup>

        <CommandSeparator />

        <CommandGroup heading="Case Studies">
          {CASE_STUDIES.map((study) => (
            <CommandItem
              key={study.slug}
              value={`${study.title} ${study.client} ${study.employer} ${study.stack.join(' ')}`}
              onSelect={() => navigateToHash(`#work-${study.slug}`)}
            >
              <FolderGit2 aria-hidden="true" className="text-trace" />
              <div className="flex min-w-0 flex-1 flex-col">
                <span className="truncate">{study.title}</span>
                <span className="truncate font-mono text-[11px] text-muted-foreground">
                  {study.client} · {study.period}
                </span>
              </div>
            </CommandItem>
          ))}
        </CommandGroup>

        <CommandSeparator />

        <CommandGroup heading="Actions">
          <CommandItem
            value={`copy email ${PROFILE.email} contact`}
            onSelect={() => {
              void copyEmail();
            }}
          >
            <Copy aria-hidden="true" className="text-signal" />
            <span>Copy email</span>
            <CommandShortcut className="font-mono">
              {PROFILE.email}
            </CommandShortcut>
          </CommandItem>

          <CommandItem
            value="download resume cv pdf"
            onSelect={() => openExternal(PROFILE.resumeUrl)}
          >
            <FileDown aria-hidden="true" className="text-signal" />
            <span>Download résumé (PDF)</span>
            <CommandShortcut className="font-mono">PDF</CommandShortcut>
          </CommandItem>

          <CommandItem
            value="open linkedin profile"
            onSelect={() => openExternal(PROFILE.linkedin)}
          >
            <Linkedin aria-hidden="true" className="text-trace" />
            <span>Open LinkedIn</span>
          </CommandItem>

          {PROFILE.github ? (
            <CommandItem
              value="open github profile repositories"
              onSelect={() => openExternal(PROFILE.github!)}
            >
              <Code2 aria-hidden="true" className="text-trace" />
              <span>Open GitHub</span>
            </CommandItem>
          ) : null}

          <CommandItem
            value="toggle theme dark light blueprint drafting paper"
            onSelect={handleToggleTheme}
          >
            {theme === 'dark' ? (
              <Sun aria-hidden="true" className="text-signal" />
            ) : (
              <Moon aria-hidden="true" className="text-signal" />
            )}
            <span>
              {theme === 'dark'
                ? 'Switch to light theme (Drafting paper)'
                : 'Switch to dark theme (Blueprint)'}
            </span>
          </CommandItem>

          <CommandItem
            value="view source code github repository"
            onSelect={() => openExternal(SOURCE_REPO_URL)}
          >
            <Code2 aria-hidden="true" className="text-muted-foreground" />
            <span>View source on GitHub</span>
          </CommandItem>
        </CommandGroup>
      </CommandList>
    </CommandDialog>
  );
}
