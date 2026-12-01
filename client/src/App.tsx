import { Suspense, lazy } from 'react';
import { Route, Switch } from 'wouter';
import { Toaster } from '@/components/ui/toaster';
import { ShowcaseProvider } from '@/contexts/showcase-context';
import { ThemeProvider } from '@/contexts/theme-context';
import Home from '@/pages/home';

const ColophonPage = lazy(() => import('@/pages/colophon'));
const NotFoundPage = lazy(() => import('@/pages/not-found'));

function RouteFallback() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background bg-grid font-mono text-xs tracking-widest text-muted-foreground uppercase">
      Loading sheet...
    </div>
  );
}

function AppRoutes() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/colophon">
        {() => (
          <Suspense fallback={<RouteFallback />}>
            <ColophonPage />
          </Suspense>
        )}
      </Route>
      <Route>
        {() => (
          <Suspense fallback={<RouteFallback />}>
            <NotFoundPage />
          </Suspense>
        )}
      </Route>
    </Switch>
  );
}

function App() {
  return (
    <ThemeProvider>
      <ShowcaseProvider>
        <Toaster />
        <AppRoutes />
      </ShowcaseProvider>
    </ThemeProvider>
  );
}

export default App;
