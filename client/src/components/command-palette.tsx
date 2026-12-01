import { useCallback, useRef } from 'react';
import type React from 'react';
import {
  ArrowRight,
  Code2,
  Compass,
  Copy,
  FileDown,
  FolderGit2,
  Layers,
  Linkedin,
  Moon,
  Sun,
} from 'lucide-react';
import { useLocation } from 'wouter';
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
import { CASE_STUDIES, NAV_SECTIONS, NAV_SECTIONS_V1, PROFILE } from '@/data';
import {
  SHOWCASE_OPTIONS,
  useShowcase,
  type ShowcaseVersion,
} from '@/contexts/showcase-context';
import { useTheme } from '@/contexts/theme-context';
import { useToast } from '@/hooks/use-toast';

const SOURCE_REPO_URL = 'https://github.com/kapilrc/kapilrc.github.io';

export interface CommandPaletteProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  returnFocusRef?: React.MutableRefObject<HTMLElement | null>;
}

export default function CommandPalette({
  open,
  onOpenChange,
  returnFocusRef,
}: CommandPaletteProps): React.JSX.Element {
  const { theme, toggleTheme } = useTheme();
  const { version, setVersion } = useShowcase();
  const { toast } = useToast();
  const [location, setLocation] = useLocation();
  const skipFocusRestoreRef = useRef(false);

  const navSections = version === 'v1' ? NAV_SECTIONS_V1 : NAV_SECTIONS;

  const handleCloseAutoFocus = useCallback(
    (event: Event) => {
      if (skipFocusRestoreRef.current) {
        skipFocusRestoreRef.current = false;
        return;
      }

      const target = returnFocusRef?.current;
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

      const scrollToTarget = () => {
        const search = window.location.search;
        window.history.replaceState(null, '', `/${search}#${id}`);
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
      };

      if (location !== '/') {
        setLocation('/');
        window.setTimeout(scrollToTarget, 120);
      } else {
        window.setTimeout(scrollToTarget, 60);
      }
    },
    [location, onOpenChange, setLocation],
  );

  const navigateToRoute = useCallback(
    (path: string) => {
      skipFocusRestoreRef.current = true;
      onOpenChange(false);
      setLocation(path);
      window.scrollTo({ top: 0 });
    },
    [onOpenChange, setLocation],
  );

  const handleSwitchShowcase = useCallback(
    (next: ShowcaseVersion) => {
      skipFocusRestoreRef.current = true;
      onOpenChange(false);
      setVersion(next);
    },
    [onOpenChange, setVersion],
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
      description="Navigate sections, jump to case studies, switch showcase editions, or run quick actions."
    >
      <CommandInput placeholder="Jump to section, case study, showcase, or action..." />
      <CommandList>
        <CommandEmpty className="py-8 text-center font-mono text-xs text-muted-foreground">
          No matching section, case study, or action.
        </CommandEmpty>

        <CommandGroup heading="Navigate">
          {navSections.map((section) => (
            <CommandItem
              key={section.id}
              value={`${section.index} ${section.label} ${section.shortLabel ?? ''} ${section.id}`}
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

        <CommandGroup heading="Showcase & Under the Hood">
          <CommandItem
            value="under the hood colophon site architecture tokens bundle stats"
            onSelect={() => navigateToRoute('/colophon')}
          >
            <Compass aria-hidden="true" className="text-signal" />
            <span>Open Under the Hood</span>
            <CommandShortcut className="font-mono">/colophon</CommandShortcut>
          </CommandItem>

          {SHOWCASE_OPTIONS.map((option) => (
            <CommandItem
              key={option.version}
              value={`switch showcase edition ${option.version} ${option.label}`}
              onSelect={() => handleSwitchShowcase(option.version)}
            >
              <Layers aria-hidden="true" className="text-trace" />
              <span>Switch to {option.label}</span>
              <CommandShortcut className="font-mono">
                {version === option.version ? 'ACTIVE' : `?v=${option.version.slice(1)}`}
              </CommandShortcut>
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
