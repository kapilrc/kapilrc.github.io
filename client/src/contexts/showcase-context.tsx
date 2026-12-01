import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from 'react';
import type React from 'react';
import { useLocation } from 'wouter';

export type ShowcaseVersion = 'v2' | 'v1';

export interface ShowcaseMeta {
  version: ShowcaseVersion;
  shortLabel: string;
  label: string;
  description: string;
}

export const SHOWCASE_OPTIONS: readonly ShowcaseMeta[] = [
  {
    version: 'v2',
    shortLabel: 'v2',
    label: 'v2 · Interactive',
    description:
      'Interactive Architecture Lab, Agentic Engineering workflow & performance-tuned Blueprint.',
  },
  {
    version: 'v1',
    shortLabel: 'v1',
    label: 'v1 · Blueprint Dossier',
    description:
      'Frozen Iteration 1 static 7-section Blueprint portfolio snapshot.',
  },
] as const;

interface ShowcaseContextValue {
  version: ShowcaseVersion;
  setVersion: (next: ShowcaseVersion) => void;
}

const ShowcaseContext = createContext<ShowcaseContextValue | undefined>(
  undefined,
);

function parseVersionFromSearch(search: string): ShowcaseVersion {
  const params = new URLSearchParams(search);
  return params.get('v') === '1' ? 'v1' : 'v2';
}

// eslint-disable-next-line react-refresh/only-export-components
export function useShowcase(): ShowcaseContextValue {
  const context = useContext(ShowcaseContext);
  if (!context) {
    throw new Error('useShowcase must be used within a ShowcaseProvider');
  }
  return context;
}

export function ShowcaseProvider({
  children,
}: {
  children: React.ReactNode;
}): React.JSX.Element {
  // Always start as 'v2' during SSR and initial hydration for zero mismatch.
  const [version, setVersionState] = useState<ShowcaseVersion>('v2');
  const [location, setLocation] = useLocation();

  useEffect(() => {
    const syncFromUrl = () => {
      setVersionState(parseVersionFromSearch(window.location.search));
    };

    syncFromUrl();
    window.addEventListener('popstate', syncFromUrl);
    return () => window.removeEventListener('popstate', syncFromUrl);
  }, []);

  const setVersion = useCallback(
    (next: ShowcaseVersion) => {
      setVersionState(next);

      if (typeof window === 'undefined') {
        return;
      }

      const targetQuery = next === 'v1' ? '?v=1' : '?v=2';

      if (location !== '/') {
        setLocation(`/${targetQuery}`);
        window.scrollTo({ top: 0 });
        return;
      }

      const nextUrl = `/${targetQuery}`;
      if (`${window.location.pathname}${window.location.search}` !== nextUrl) {
        window.history.pushState(null, '', nextUrl);
      }
      window.scrollTo({ top: 0 });
    },
    [location, setLocation],
  );

  return (
    <ShowcaseContext.Provider value={{ version, setVersion }}>
      {children}
    </ShowcaseContext.Provider>
  );
}
