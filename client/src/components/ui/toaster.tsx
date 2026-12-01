import { X } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { cn } from '@/lib/utils';

export function Toaster() {
  const { toasts, dismiss } = useToast();

  return (
    <div
      aria-live="polite"
      aria-atomic="true"
      className="pointer-events-none fixed right-4 bottom-4 z-[100] flex w-[calc(100vw-2rem)] max-w-sm flex-col gap-2"
    >
      {toasts.map(({ id, title, description, variant = 'default' }) => (
        <div
          key={id}
          role="status"
          className={cn(
            'pointer-events-auto relative flex items-start justify-between gap-3 rounded-md border p-4 shadow-lg',
            variant === 'destructive'
              ? 'border-destructive bg-destructive text-destructive-foreground'
              : 'border-line border-l-2 border-l-signal bg-card text-foreground',
          )}
        >
          <div className="grid gap-1">
            {title ? (
              <p className="font-mono text-xs font-semibold tracking-wide uppercase">
                {title}
              </p>
            ) : null}
            {description ? (
              <p className="text-xs text-muted-foreground">{description}</p>
            ) : null}
          </div>
          <button
            type="button"
            onClick={() => dismiss(id)}
            aria-label="Dismiss notification"
            className="rounded p-1 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
          >
            <X aria-hidden="true" className="h-3.5 w-3.5" />
          </button>
        </div>
      ))}
    </div>
  );
}
