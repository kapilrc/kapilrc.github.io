import { LazyMotion, MotionConfig, domAnimation } from 'framer-motion';
import { Route, Switch } from 'wouter';
import { Toaster } from '@/components/ui/toaster';
import { ThemeProvider } from '@/contexts/theme-context';
import Home from '@/pages/home';
import NotFound from '@/pages/not-found';

function AppRoutes() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <ThemeProvider>
      <MotionConfig reducedMotion="user">
        <LazyMotion features={domAnimation}>
          <Toaster />
          <AppRoutes />
        </LazyMotion>
      </MotionConfig>
    </ThemeProvider>
  );
}

export default App;
