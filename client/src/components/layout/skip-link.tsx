import type React from 'react';

export default function SkipLink(): React.JSX.Element {
  return (
    <a
      href="#main"
      className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:inline-flex focus:items-center focus:rounded-md focus:border focus:border-signal focus:bg-background focus:px-4 focus:py-2 focus:font-mono focus:text-xs focus:font-medium focus:tracking-widest focus:text-foreground focus:uppercase focus:shadow-lg"
    >
      Skip to main content
    </a>
  );
}
