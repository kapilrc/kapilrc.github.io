import { Moon, Sun } from 'lucide-react';
import { useTheme } from '@/contexts/theme-context';

export function ThemeToggle() {
  const { toggleTheme } = useTheme();

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label="Toggle color theme"
      title="Toggle color theme"
      className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-line/80 bg-card/50 text-foreground transition-colors hover:border-signal/60 hover:bg-muted"
    >
      <Sun
        aria-hidden="true"
        className="hidden h-4 w-4 text-signal dark:block"
      />
      <Moon
        aria-hidden="true"
        className="block h-4 w-4 text-foreground dark:hidden"
      />
      <span className="sr-only">Toggle color theme</span>
    </button>
  );
}
