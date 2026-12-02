import { useEffect, useRef, useState } from 'react';
import type React from 'react';
import {
  BarChart3,
  CheckCircle2,
  ClipboardList,
  Globe,
  Lock,
  LogIn,
  RefreshCw,
  ShieldAlert,
  ShieldCheck,
  SlidersHorizontal,
  Users,
} from 'lucide-react';
import type {
  SimulatorRoleId,
  TokenLifecycleState,
} from '@/data/blueprint-auth';
import { cn } from '@/lib/utils';

type MockAppRoute = 'analytics' | 'surveys' | 'rules' | 'iam';

interface MockNavItem {
  id: MockAppRoute;
  path: string;
  label: string;
  surfaceId: string;
  icon: typeof BarChart3;
  minRoles: readonly SimulatorRoleId[];
}

const MOCK_NAV_ITEMS: readonly MockNavItem[] = [
  {
    id: 'analytics',
    path: '/analytics',
    label: 'Analytics',
    surfaceId: 'analytics-read',
    icon: BarChart3,
    minRoles: ['viewer', 'editor', 'admin'],
  },
  {
    id: 'surveys',
    path: '/surveys',
    label: 'Survey Builder',
    surfaceId: 'survey-write',
    icon: ClipboardList,
    minRoles: ['editor', 'admin'],
  },
  {
    id: 'rules',
    path: '/rules',
    label: 'Rules Engine',
    surfaceId: 'rules-publish',
    icon: SlidersHorizontal,
    minRoles: ['admin'],
  },
  {
    id: 'iam',
    path: '/iam',
    label: 'Tenant IAM',
    surfaceId: 'iam-patch',
    icon: Users,
    minRoles: ['admin'],
  },
];

const DEMO_BAR_SERIES = [
  { label: 'BDR', heightClass: 'h-14' },
  { label: 'NBA', heightClass: 'h-20' },
  { label: 'SURV', heightClass: 'h-16' },
  { label: 'RULE', heightClass: 'h-12' },
  { label: 'AUTH', heightClass: 'h-24' },
] as const;

const INITIAL_RULES = [
  {
    id: 'rule-mfa',
    name: 'Enforce MFA for privileged scopes',
    enabled: true,
  },
  {
    id: 'rule-skew',
    name: 'Proactive silent refresh (< 60s skew)',
    enabled: true,
  },
  {
    id: 'rule-audit',
    name: 'Log all 403 gateway claim rejections',
    enabled: true,
  },
] as const;

const DEMO_IAM_USERS = [
  { name: 'A. Patel', role: 'Org Admin', scope: 'iam.admin' },
  { name: 'R. Nair', role: 'Editor', scope: 'survey.write' },
  { name: 'M. Silva', role: 'Viewer', scope: 'analytics.read' },
] as const;

export interface MockAppViewportProps {
  roleId: SimulatorRoleId;
  tokenState: TokenLifecycleState;
  onDispatchSurface: (surfaceId: string) => void;
  onRestoreSession: (returnPath: string) => void;
}

interface ActionFeedback {
  phase: 'refreshing' | 'ok' | 'denied';
  message: string;
}

export default function MockAppViewport({
  roleId,
  tokenState,
  onDispatchSurface,
  onRestoreSession,
}: MockAppViewportProps): React.JSX.Element {
  const [activeRoute, setActiveRoute] = useState<MockAppRoute>('analytics');
  const [surveyTitle, setSurveyTitle] = useState<string>(
    'Q3 Platform Readiness Check',
  );
  const [surveyRequireAuth, setSurveyRequireAuth] = useState<boolean>(true);
  const [rules, setRules] = useState<
    Array<{ id: string; name: string; enabled: boolean }>
  >(() => INITIAL_RULES.map((item) => ({ ...item })));
  const [feedback, setFeedback] = useState<ActionFeedback | null>(null);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  const clearPendingTimer = () => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  };

  const activeNav =
    MOCK_NAV_ITEMS.find((item) => item.id === activeRoute) ?? MOCK_NAV_ITEMS[0];

  const roleBadgeLabel =
    roleId === 'admin' ? 'Org Admin' : roleId === 'editor' ? 'Editor' : 'Viewer';

  const ttlBadgeLabel =
    tokenState === 'valid'
      ? 'Valid 28m'
      : tokenState === 'expiring'
        ? 'Expiring 42s'
        : 'Revoked 0s';

  const ttlBadgeClass =
    tokenState === 'valid'
      ? 'border-ok/40 bg-ok/10 text-ok'
      : tokenState === 'expiring'
        ? 'border-signal/50 bg-signal/10 text-signal'
        : 'border-warn/50 bg-warn/10 text-warn';

  const runProtectedAction = (
    surfaceId: string,
    allowedRoles: readonly SimulatorRoleId[],
    actionLabel: string,
  ) => {
    clearPendingTimer();
    onDispatchSurface(surfaceId);

    if (tokenState === 'expired') {
      setFeedback({
        phase: 'denied',
        message: '401 Unauthorized - Session expired. Redirecting to OIDC login.',
      });
      return;
    }

    if (!allowedRoles.includes(roleId)) {
      setFeedback({
        phase: 'denied',
        message: `403 RBAC Denied - ${roleBadgeLabel} lacks required scope for ${actionLabel}.`,
      });
      return;
    }

    if (tokenState === 'expiring') {
      const reducedMotion =
        typeof window !== 'undefined' &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      if (reducedMotion) {
        setFeedback({
          phase: 'ok',
          message:
            'Silent token refresh via Host Broker -> 200 OK - Action completed with zero session interruption',
        });
        return;
      }

      setFeedback({
        phase: 'refreshing',
        message:
          'Silent token refresh via Host Broker -> replaying queued request...',
      });

      timerRef.current = window.setTimeout(() => {
        timerRef.current = null;
        setFeedback({
          phase: 'ok',
          message:
            '200 OK - Action completed with zero session interruption',
        });
      }, 450);
      return;
    }

    setFeedback({
      phase: 'ok',
      message: `200 OK - ${actionLabel} completed with in-memory Bearer token.`,
    });
  };

  const handleRouteSelect = (item: MockNavItem) => {
    clearPendingTimer();
    setActiveRoute(item.id);
    if (tokenState === 'expired') {
      setFeedback(null);
      return;
    }

    if (tokenState === 'expiring' && item.minRoles.includes(roleId)) {
      const reducedMotion =
        typeof window !== 'undefined' &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      onDispatchSurface(item.surfaceId);

      if (reducedMotion) {
        setFeedback({
          phase: 'ok',
          message:
            'Silent token refresh via Host Broker -> 200 OK - Route data loaded with zero interruption.',
        });
        return;
      }

      setFeedback({
        phase: 'refreshing',
        message:
          'Silent token refresh via Host Broker -> replaying queued request...',
      });
      timerRef.current = window.setTimeout(() => {
        timerRef.current = null;
        setFeedback({
          phase: 'ok',
          message:
            '200 OK - Action completed with zero session interruption',
        });
      }, 450);
      return;
    }

    setFeedback(null);
  };

  const handleToggleRule = (id: string) => {
    setRules((prev) =>
      prev.map((rule) =>
        rule.id === id ? { ...rule, enabled: !rule.enabled } : rule,
      ),
    );
  };

  const handleSignInAgain = () => {
    clearPendingTimer();
    onRestoreSession(activeNav.path);
    setFeedback({
      phase: 'ok',
      message: `200 OK - Session restored cleanly. Returned to ${activeNav.path}.`,
    });
  };

  return (
    <div
      aria-label="Live interactive mock enterprise portal viewport"
      className="hairline tick-corners min-w-0 overflow-hidden rounded-[var(--radius)] bg-card/95"
    >
      {/* Browser Window Chrome */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line bg-muted/50 px-3 py-2.5">
        <div className="flex min-w-0 flex-1 items-center gap-2">
          <div aria-hidden="true" className="flex shrink-0 items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-warn/70" />
            <span className="h-2.5 w-2.5 rounded-full bg-signal/70" />
            <span className="h-2.5 w-2.5 rounded-full bg-ok/70" />
          </div>

          <div className="flex min-w-0 flex-1 items-center gap-1.5 rounded-[var(--radius-sm)] border border-line bg-background px-2.5 py-1 font-mono text-[11px] text-muted-foreground">
            <Globe className="h-3 w-3 shrink-0 text-trace" aria-hidden="true" />
            <span className="truncate">
              https://app.enterprise-portal.internal{activeNav.path}
            </span>
          </div>
        </div>

        {/* Live Session & TTL Pills */}
        <div className="flex shrink-0 flex-wrap items-center gap-1.5 font-mono text-[10.5px]">
          <span className="rounded-[var(--radius-sm)] border border-line bg-background px-2 py-0.5 font-medium text-foreground">
            {roleBadgeLabel}
          </span>
          <span
            className={cn(
              'inline-flex items-center gap-1 rounded-[var(--radius-sm)] border px-2 py-0.5 font-medium',
              ttlBadgeClass,
            )}
          >
            <span
              aria-hidden="true"
              className={cn(
                'h-1.5 w-1.5 rounded-full',
                tokenState === 'valid'
                  ? 'bg-ok'
                  : tokenState === 'expiring'
                    ? 'bg-signal'
                    : 'bg-warn',
              )}
            />
            {ttlBadgeLabel}
          </span>
        </div>
      </div>

      {/* Mock App Shell: Sidebar + Active Viewport */}
      <div className="grid grid-cols-1 md:grid-cols-12">
        {/* App Sidebar */}
        <nav
          aria-label="Mock enterprise portal routes"
          className="border-b border-line bg-background/60 p-2.5 md:col-span-4 md:border-r md:border-b-0 lg:col-span-4"
        >
          <p className="mb-2 hidden px-2 font-mono text-[10px] tracking-wider text-muted-foreground uppercase md:block">
            HOST SHELL ROUTES
          </p>
          <div className="flex flex-wrap gap-1.5 md:flex-col">
            {MOCK_NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const isActive = item.id === activeRoute;
              const isLocked =
                tokenState !== 'expired' && !item.minRoles.includes(roleId);

              return (
                <button
                  key={item.id}
                  type="button"
                  aria-current={isActive ? 'page' : undefined}
                  onClick={() => handleRouteSelect(item)}
                  className={cn(
                    'flex items-center justify-between gap-2 rounded-[var(--radius-sm)] border px-2.5 py-2 text-left font-mono text-xs transition-colors md:w-full',
                    isActive
                      ? 'border-signal bg-signal/15 font-medium text-foreground'
                      : 'border-transparent text-muted-foreground hover:border-line hover:bg-card hover:text-foreground',
                  )}
                >
                  <span className="inline-flex items-center gap-2">
                    <Icon
                      className={cn(
                        'h-3.5 w-3.5 shrink-0',
                        isActive ? 'text-signal' : 'text-trace',
                      )}
                      aria-hidden="true"
                    />
                    <span>{item.label}</span>
                  </span>
                  {isLocked ? (
                    <Lock
                      className="h-3 w-3 shrink-0 text-warn"
                      aria-label="Restricted for active role"
                    />
                  ) : null}
                </button>
              );
            })}
          </div>
        </nav>

        {/* Active App Content Area */}
        <div className="min-w-0 p-4 md:col-span-8 lg:col-span-8">
          {/* In-app Auth Lifecycle Feedback Strip */}
          {feedback ? (
            <div
              role="status"
              aria-live="polite"
              className={cn(
                'mb-3.5 flex items-start gap-2 rounded-[var(--radius)] border px-3 py-2 font-mono text-[11px] leading-relaxed',
                feedback.phase === 'refreshing'
                  ? 'border-signal/60 bg-signal/10 text-signal'
                  : feedback.phase === 'ok'
                    ? 'border-ok/50 bg-ok/10 text-ok'
                    : 'border-warn/60 bg-warn/10 text-warn',
              )}
            >
              {feedback.phase === 'refreshing' ? (
                <RefreshCw
                  className="mt-0.5 h-3.5 w-3.5 shrink-0 animate-spin"
                  aria-hidden="true"
                />
              ) : feedback.phase === 'ok' ? (
                <CheckCircle2
                  className="mt-0.5 h-3.5 w-3.5 shrink-0"
                  aria-hidden="true"
                />
              ) : (
                <ShieldAlert
                  className="mt-0.5 h-3.5 w-3.5 shrink-0"
                  aria-hidden="true"
                />
              )}
              <span>{feedback.message}</span>
            </div>
          ) : null}

          {/* Expired Session: OIDC Re-Authentication Gate */}
          {tokenState === 'expired' ? (
            <div className="rounded-[var(--radius)] border border-warn/50 bg-warn/5 p-5 text-center">
              <div className="mx-auto inline-flex h-10 w-10 items-center justify-center rounded-full border border-warn/40 bg-warn/10 text-warn">
                <Lock className="h-5 w-5" aria-hidden="true" />
              </div>
              <p className="mt-3 font-mono text-[11px] tracking-wider text-warn uppercase">
                OIDC RE-AUTHENTICATION GATE
              </p>
              <h4 className="mt-1 font-display text-lg font-semibold text-foreground">
                Session Expired
              </h4>
              <p className="mt-1.5 font-mono text-xs text-muted-foreground">
                Session expired · Return URL preserved:{' '}
                <code className="text-trace">{activeNav.path}</code>
              </p>
              <p className="mx-auto mt-2 max-w-md text-xs leading-relaxed text-muted-foreground">
                Host Auth Broker flushed the single-flight 401 queue once,
                cleared in-memory tokens, and unmounted protected remote views
                with zero infinite retry loops.
              </p>
              <button
                type="button"
                onClick={handleSignInAgain}
                className="mt-4 inline-flex items-center gap-2 rounded-[var(--radius)] bg-signal px-4 py-2 font-mono text-xs font-medium text-signal-foreground transition-opacity hover:opacity-90"
              >
                <LogIn className="h-3.5 w-3.5" aria-hidden="true" />
                Sign In Again (Restore Valid Token)
              </button>
            </div>
          ) : activeRoute === 'analytics' ? (
            /* Route 1: Analytics Dashboard */
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <span className="font-mono text-[10.5px] tracking-wider text-trace uppercase">
                    GET /api/v1/analytics/summary
                  </span>
                  <h4 className="font-display text-base font-semibold text-foreground">
                    Analytics Dashboard
                  </h4>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    runProtectedAction(
                      'analytics-read',
                      ['viewer', 'editor', 'admin'],
                      'Analytics Refresh',
                    )
                  }
                  className="hairline inline-flex items-center gap-1.5 rounded-[var(--radius)] bg-background px-2.5 py-1.5 font-mono text-[11px] text-foreground transition-colors hover:border-signal hover:text-signal"
                >
                  <RefreshCw className="h-3 w-3" aria-hidden="true" />
                  Refresh Feed
                </button>
              </div>

              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                <div className="rounded-[var(--radius)] border border-line bg-background/80 p-3">
                  <span className="font-mono text-[10px] text-muted-foreground uppercase">
                    Active Remotes
                  </span>
                  <p className="mt-1 font-display text-lg font-semibold text-foreground">
                    4 / 4 OK
                  </p>
                </div>
                <div className="rounded-[var(--radius)] border border-line bg-background/80 p-3">
                  <span className="font-mono text-[10px] text-muted-foreground uppercase">
                    Token Storage
                  </span>
                  <p className="mt-1 font-display text-lg font-semibold text-ok">
                    In-Memory
                  </p>
                </div>
                <div className="rounded-[var(--radius)] border border-line bg-background/80 p-3">
                  <span className="font-mono text-[10px] text-muted-foreground uppercase">
                    RBAC Scope
                  </span>
                  <p className="mt-1 font-mono text-xs font-semibold text-trace">
                    analytics.read
                  </p>
                </div>
              </div>

              <div className="rounded-[var(--radius)] border border-line bg-background/80 p-3.5">
                <div className="mb-2 flex items-center justify-between font-mono text-[10px] text-muted-foreground uppercase">
                  <span>DEMO TELEMETRY DISTRIBUTION</span>
                  <span className="text-ok">AUTHENTICATED</span>
                </div>
                <div
                  aria-hidden="true"
                  className="flex h-28 items-end justify-around gap-2 border-b border-line pb-2"
                >
                  {DEMO_BAR_SERIES.map((bar) => (
                    <div
                      key={bar.label}
                      className="flex flex-1 flex-col items-center gap-1.5"
                    >
                      <div
                        className={cn(
                          'w-full max-w-10 rounded-t-xs border border-trace/60 bg-trace/25',
                          bar.heightClass,
                        )}
                      />
                      <span className="font-mono text-[10px] text-muted-foreground">
                        {bar.label}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ) : activeRoute === 'surveys' ? (
            /* Route 2: Survey Builder */
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <span className="font-mono text-[10.5px] tracking-wider text-trace uppercase">
                    POST /api/v1/surveys/draft
                  </span>
                  <h4 className="font-display text-base font-semibold text-foreground">
                    Survey Builder
                  </h4>
                </div>
                <span className="rounded-[var(--radius-sm)] border border-line bg-background px-2 py-0.5 font-mono text-[10px] text-muted-foreground">
                  REQ: survey.write
                </span>
              </div>

              {roleId === 'viewer' ? (
                <div className="flex items-start gap-2.5 rounded-[var(--radius)] border border-warn/50 bg-warn/10 p-3 text-xs">
                  <Lock
                    className="mt-0.5 h-4 w-4 shrink-0 text-warn"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-mono font-medium text-warn">
                      Read-Only Mode (Viewer)
                    </p>
                    <p className="mt-0.5 text-muted-foreground">
                      Host RBAC Guard disabled Save Draft because Viewer lacks
                      the <code className="text-foreground">content.editor</code>{' '}
                      role and <code className="text-foreground">survey.write</code>{' '}
                      scope.
                    </p>
                  </div>
                </div>
              ) : null}

              <div className="space-y-3 rounded-[var(--radius)] border border-line bg-background/80 p-3.5">
                <div>
                  <label
                    htmlFor="mock-survey-title"
                    className="block font-mono text-[11px] text-muted-foreground uppercase"
                  >
                    Survey Draft Title
                  </label>
                  <input
                    id="mock-survey-title"
                    type="text"
                    value={surveyTitle}
                    disabled={roleId === 'viewer'}
                    onChange={(event) => setSurveyTitle(event.target.value)}
                    className="mt-1.5 w-full rounded-[var(--radius-sm)] border border-line bg-card px-3 py-1.5 text-sm text-foreground disabled:cursor-not-allowed disabled:opacity-60"
                  />
                </div>

                <label className="flex items-center gap-2 text-xs text-muted-foreground">
                  <input
                    type="checkbox"
                    checked={surveyRequireAuth}
                    disabled={roleId === 'viewer'}
                    onChange={(event) =>
                      setSurveyRequireAuth(event.target.checked)
                    }
                    className="h-3.5 w-3.5 accent-signal"
                  />
                  Require authenticated MSAL tenant claim on submission
                </label>

                <div className="flex flex-wrap items-center gap-2 pt-1">
                  <button
                    type="button"
                    disabled={roleId === 'viewer'}
                    onClick={() =>
                      runProtectedAction(
                        'survey-write',
                        ['editor', 'admin'],
                        'Save Draft',
                      )
                    }
                    className="inline-flex items-center gap-1.5 rounded-[var(--radius)] bg-signal px-3.5 py-1.5 font-mono text-xs font-medium text-signal-foreground transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-45"
                  >
                    <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                    Save Draft
                  </button>

                  {roleId === 'viewer' ? (
                    <button
                      type="button"
                      onClick={() =>
                        runProtectedAction(
                          'survey-write',
                          ['editor', 'admin'],
                          'Direct Survey POST',
                        )
                      }
                      className="hairline inline-flex items-center gap-1.5 rounded-[var(--radius)] bg-card px-3 py-1.5 font-mono text-[11px] text-warn transition-colors hover:border-warn"
                    >
                      Probe API (Verify 403)
                    </button>
                  ) : null}
                </div>
              </div>
            </div>
          ) : activeRoute === 'rules' ? (
            /* Route 3: Rules Engine */
            roleId !== 'admin' ? (
              <div className="rounded-[var(--radius)] border border-warn/50 bg-warn/5 p-4 sm:p-5">
                <div className="flex items-center gap-2 font-mono text-[11px] font-medium tracking-wider text-warn uppercase">
                  <ShieldAlert className="h-4 w-4" aria-hidden="true" />
                  403 RBAC Guard - Insufficient Scope
                </div>
                <h4 className="mt-2 font-display text-base font-semibold text-foreground">
                  Rules Engine Publish Restricted
                </h4>
                <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                  Signed in as <strong className="text-foreground">{roleBadgeLabel}</strong>.
                  Publishing production rules requires the{' '}
                  <code className="font-mono text-trace">rules.publish</code>{' '}
                  scope and{' '}
                  <code className="font-mono text-trace">rules.publisher</code>{' '}
                  role.
                </p>
                <div className="mt-3.5 flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      runProtectedAction(
                        'rules-publish',
                        ['admin'],
                        'Publish Rule',
                      )
                    }
                    className="hairline rounded-[var(--radius)] bg-card px-3 py-1.5 font-mono text-xs text-warn transition-colors hover:border-warn"
                  >
                    Probe API (Verify 403)
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveRoute('analytics')}
                    className="hairline rounded-[var(--radius)] bg-background px-3 py-1.5 font-mono text-xs text-foreground transition-colors hover:border-signal"
                  >
                    Return to Analytics
                  </button>
                </div>
              </div>
            ) : (
              <div className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <span className="font-mono text-[10.5px] tracking-wider text-trace uppercase">
                      PUT /api/v1/rules/release
                    </span>
                    <h4 className="font-display text-base font-semibold text-foreground">
                      Rules Engine
                    </h4>
                  </div>
                  <span className="rounded-[var(--radius-sm)] border border-ok/40 bg-ok/10 px-2 py-0.5 font-mono text-[10px] text-ok">
                    SCOPE: rules.publish
                  </span>
                </div>

                <ul className="space-y-2">
                  {rules.map((rule) => (
                    <li
                      key={rule.id}
                      className="flex items-center justify-between gap-3 rounded-[var(--radius)] border border-line bg-background/80 px-3 py-2.5"
                    >
                      <span className="text-xs font-medium text-foreground">
                        {rule.name}
                      </span>
                      <button
                        type="button"
                        role="switch"
                        aria-checked={rule.enabled}
                        aria-label={`Toggle ${rule.name}`}
                        onClick={() => handleToggleRule(rule.id)}
                        className={cn(
                          'relative inline-flex h-5 w-9 shrink-0 items-center rounded-full border transition-colors',
                          rule.enabled
                            ? 'border-ok bg-ok/80'
                            : 'border-line bg-muted',
                        )}
                      >
                        <span
                          aria-hidden="true"
                          className={cn(
                            'inline-block h-3.5 w-3.5 rounded-full bg-background transition-transform',
                            rule.enabled ? 'translate-x-4' : 'translate-x-0.5',
                          )}
                        />
                      </button>
                    </li>
                  ))}
                </ul>

                <button
                  type="button"
                  onClick={() =>
                    runProtectedAction(
                      'rules-publish',
                      ['admin'],
                      'Publish Rule',
                    )
                  }
                  className="inline-flex items-center gap-1.5 rounded-[var(--radius)] bg-signal px-3.5 py-1.5 font-mono text-xs font-medium text-signal-foreground transition-opacity hover:opacity-90"
                >
                  <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                  Publish Rule
                </button>
              </div>
            )
          ) : /* Route 4: Tenant IAM */
          roleId !== 'admin' ? (
            <div className="rounded-[var(--radius)] border border-warn/50 bg-warn/5 p-5 text-center">
              <div className="mx-auto inline-flex h-10 w-10 items-center justify-center rounded-full border border-warn/40 bg-warn/10 text-warn">
                <ShieldAlert className="h-5 w-5" aria-hidden="true" />
              </div>
              <p className="mt-3 font-mono text-[11px] font-medium tracking-wider text-warn uppercase">
                403 ACCESS RESTRICTED · HOST ROUTE GUARD
              </p>
              <h4 className="mt-1 font-display text-lg font-semibold text-foreground">
                Tenant IAM Remote Blocked
              </h4>
              <p className="mt-1.5 font-mono text-xs text-muted-foreground">
                Required Role:{' '}
                <code className="text-signal">platform.admin</code> (
                <code className="text-trace">tenant.admin</code> /{' '}
                <code className="text-trace">iam.admin</code>)
              </p>
              <p className="mx-auto mt-2 max-w-md text-xs leading-relaxed text-muted-foreground">
                Host Shell prevented the privileged IAM module from mounting for{' '}
                <strong className="text-foreground">{roleBadgeLabel}</strong>.
                Any direct PATCH call to the API Gateway also fails closed with
                403 Forbidden.
              </p>
              <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
                <button
                  type="button"
                  onClick={() => setActiveRoute('analytics')}
                  className="rounded-[var(--radius)] bg-signal px-3.5 py-1.5 font-mono text-xs font-medium text-signal-foreground transition-opacity hover:opacity-90"
                >
                  Return to Analytics
                </button>
                <button
                  type="button"
                  onClick={() =>
                    runProtectedAction(
                      'iam-patch',
                      ['admin'],
                      'Tenant IAM Update',
                    )
                  }
                  className="hairline rounded-[var(--radius)] bg-card px-3 py-1.5 font-mono text-xs text-warn transition-colors hover:border-warn"
                >
                  Probe API (Verify 403)
                </button>
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <span className="font-mono text-[10.5px] tracking-wider text-trace uppercase">
                    PATCH /api/v1/tenant/iam/roles
                  </span>
                  <h4 className="font-display text-base font-semibold text-foreground">
                    Tenant IAM &amp; Role Bindings
                  </h4>
                </div>
                <span className="rounded-[var(--radius-sm)] border border-ok/40 bg-ok/10 px-2 py-0.5 font-mono text-[10px] text-ok">
                  ROLE: tenant.admin
                </span>
              </div>

              <div className="min-w-0 overflow-x-auto rounded-[var(--radius)] border border-line bg-background/80">
                <table className="w-full min-w-[320px] border-collapse text-left text-xs">
                  <thead>
                    <tr className="border-b border-line bg-muted/40 font-mono text-[10px] text-muted-foreground uppercase">
                      <th scope="col" className="px-3 py-2 font-medium">
                        Principal
                      </th>
                      <th scope="col" className="px-3 py-2 font-medium">
                        Assigned Role
                      </th>
                      <th scope="col" className="px-3 py-2 font-medium">
                        Scope
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-line">
                    {DEMO_IAM_USERS.map((member) => (
                      <tr key={member.name}>
                        <td className="px-3 py-2 font-medium text-foreground">
                          {member.name}
                        </td>
                        <td className="px-3 py-2 font-mono text-signal">
                          {member.role}
                        </td>
                        <td className="px-3 py-2 font-mono text-trace">
                          {member.scope}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <button
                type="button"
                onClick={() =>
                  runProtectedAction(
                    'iam-patch',
                    ['admin'],
                    'Tenant IAM Policy Save',
                  )
                }
                className="inline-flex items-center gap-1.5 rounded-[var(--radius)] bg-signal px-3.5 py-1.5 font-mono text-xs font-medium text-signal-foreground transition-opacity hover:opacity-90"
              >
                <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                Save IAM Policy
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
