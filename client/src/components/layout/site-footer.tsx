import type React from 'react';
import { ArrowUp, ExternalLink } from 'lucide-react';
import { PROFILE } from '@/data';

const SOURCE_REPO_URL = 'https://github.com/kapilrc/kapilrc.github.io';
const COPYRIGHT_YEAR = 2026;

export default function SiteFooter(): React.JSX.Element {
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
            Built with Vite · React 19 · TypeScript · Tailwind 4
          </span>
        </div>

        <div className="flex items-center gap-4 font-mono text-xs">
          <a
            href={SOURCE_REPO_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-muted-foreground transition-colors hover:text-trace"
          >
            <span>Source</span>
            <ExternalLink aria-hidden="true" className="h-3.5 w-3.5" />
          </a>

          <a
            href="#top"
            className="inline-flex items-center gap-1 text-muted-foreground transition-colors hover:text-signal"
          >
            <ArrowUp aria-hidden="true" className="h-3.5 w-3.5" />
            <span>Top</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
