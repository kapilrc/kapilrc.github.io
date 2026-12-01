import type React from 'react';
import { ArrowUp, FileDown, Github, Linkedin, Mail } from 'lucide-react';
import { PROFILE } from '@/data';

const COPYRIGHT_YEAR = 2026;

export interface SiteFooterProps {
  isSubpage?: boolean;
}

export default function SiteFooter({
  isSubpage = false,
}: SiteFooterProps): React.JSX.Element {
  return (
    <footer className="border-t border-line bg-card/40">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-8 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted-foreground">
          <span className="inline-flex h-6 w-6 items-center justify-center rounded border border-line bg-background font-mono text-[11px] font-semibold text-foreground">
            KC
          </span>
          <span>
            © {COPYRIGHT_YEAR} {PROFILE.name}
          </span>
          <span aria-hidden="true" className="text-line">
            |
          </span>
          <span className="font-mono text-[11px] tracking-wide">
            {PROFILE.location}
          </span>
        </div>

        <nav
          aria-label="Footer links"
          className="flex flex-wrap items-center gap-x-4 gap-y-2 font-mono text-xs"
        >
          <a
            href={`mailto:${PROFILE.email}`}
            className="inline-flex items-center gap-1.5 text-muted-foreground transition-colors hover:text-signal"
          >
            <Mail aria-hidden="true" className="h-3.5 w-3.5" />
            <span>Email</span>
          </a>

          <a
            href={PROFILE.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-muted-foreground transition-colors hover:text-trace"
          >
            <Linkedin aria-hidden="true" className="h-3.5 w-3.5" />
            <span>LinkedIn</span>
          </a>

          {PROFILE.github ? (
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-muted-foreground transition-colors hover:text-trace"
            >
              <Github aria-hidden="true" className="h-3.5 w-3.5" />
              <span>GitHub</span>
            </a>
          ) : null}

          <a
            href={PROFILE.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-muted-foreground transition-colors hover:text-signal"
          >
            <FileDown aria-hidden="true" className="h-3.5 w-3.5" />
            <span>Résumé</span>
          </a>

          <a
            href={isSubpage ? '/' : '#top'}
            className="inline-flex items-center gap-1 text-muted-foreground transition-colors hover:text-signal"
          >
            <ArrowUp aria-hidden="true" className="h-3.5 w-3.5" />
            <span>{isSubpage ? 'Home' : 'Top'}</span>
          </a>
        </nav>
      </div>
    </footer>
  );
}
