import type React from 'react';
import { ArrowLeft, Compass } from 'lucide-react';
import { Link } from 'wouter';

export default function NotFound(): React.JSX.Element {
  return (
    <main className="flex min-h-screen w-full items-center justify-center bg-background bg-grid px-4 py-16 text-foreground">
      <div className="tick-corners hairline w-full max-w-md rounded-md bg-card p-8">
        <div className="mb-4 flex items-center gap-2.5 font-mono text-xs tracking-widest text-signal uppercase">
          <Compass aria-hidden="true" className="h-4 w-4" />
          <span>ERR 404 — Sheet Not Found</span>
        </div>

        <h1 className="font-display text-3xl font-semibold tracking-tight text-foreground">
          Route outside the blueprint
        </h1>

        <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
          The page you requested does not exist or has moved. Return to the main
          architecture portfolio to explore case studies, experience, and
          contact details.
        </p>

        <div className="mt-6 flex items-center gap-3">
          <Link
            href="/"
            className="inline-flex h-10 items-center justify-center gap-2 rounded-md bg-signal px-4 py-2 text-sm font-medium text-signal-foreground transition-colors hover:bg-signal/90"
          >
            <ArrowLeft aria-hidden="true" className="h-4 w-4" />
            Back to Home
          </Link>
        </div>
      </div>
    </main>
  );
}
