import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from 'react';
import type React from 'react';

export type Theme = 'light' | 'dark';

interface ThemeContextType {
  theme: Theme;
  toggleTheme: () => void;
  setTheme: (theme: Theme) => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

// eslint-disable-next-line react-refresh/only-export-components
export function useTheme(): ThemeContextType {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
}

interface ThemeProviderProps {
  children: React.ReactNode;
}

function applyThemeToDocument(next: Theme): void {
  if (typeof document === 'undefined') return;
  const root = document.documentElement;
  root.classList.remove('light', 'dark');
  root.classList.add(next);
}

export function ThemeProvider({ children }: ThemeProviderProps) {
  // Always start as 'dark' during SSR and initial hydration to guarantee zero mismatch.
  // The inline <head> script applies the persisted theme class to <html> before first paint.
  const [theme, setThemeState] = useState<Theme>('dark');

  useEffect(() => {
    const isLight = document.documentElement.classList.contains('light');
    if (isLight) {
      setThemeState('light');
    }
  }, []);

  const setTheme = useCallback((next: Theme) => {
    setThemeState(next);
    applyThemeToDocument(next);
    try {
      localStorage.setItem('theme', next);
    } catch {
      // Ignore storage errors (private mode / blocked storage)
    }
  }, []);

  const toggleTheme = useCallback(() => {
    setThemeState((prev) => {
      const next: Theme = prev === 'dark' ? 'light' : 'dark';
      applyThemeToDocument(next);
      try {
        localStorage.setItem('theme', next);
      } catch {
        // Ignore storage errors
      }
      return next;
    });
  }, []);

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}
