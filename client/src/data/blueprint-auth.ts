/**
 * NDA-free Reference Architecture Blueprint data for BP-01:
 * Zero-Trust Frontend Auth & RBAC (`/blueprints/zero-trust-auth-rbac`).
 *
 * All JWT payloads, tenant IDs, and endpoint traces are synthetic demonstration
 * artifacts designed to illustrate enterprise frontend identity patterns.
 */

export type AuthActorId =
  | 'remote-ui'
  | 'auth-broker'
  | 'refresh-queue'
  | 'idp'
  | 'api-gateway';

export interface AuthActor {
  id: AuthActorId;
  code: string;
  label: string;
  subtitle: string;
  centerX: number;
}

export type StepTone = 'trace' | 'signal' | 'ok' | 'warn';

export interface AuthSequenceStep {
  step: number;
  from: AuthActorId;
  to: AuthActorId;
  label: string;
  status?: string;
  tone: StepTone;
  dashed?: boolean;
  detail: string;
}

export type AuthScenarioId =
  | 'authenticated-call'
  | 'silent-refresh'
  | 'refresh-storm'
  | 'rbac-denied'
  | 'session-expired';

export interface AuthFlowScenario {
  id: AuthScenarioId;
  code: string;
  shortLabel: string;
  title: string;
  badge: string;
  tone: StepTone;
  summary: string;
  keyInvariant: string;
  steps: readonly AuthSequenceStep[];
}

export type SimulatorRoleId = 'viewer' | 'editor' | 'admin';
export type TokenLifecycleState = 'valid' | 'expiring' | 'expired';

export interface SimulatorRole {
  id: SimulatorRoleId;
  label: string;
  persona: string;
  subject: string;
  roles: readonly string[];
  scopes: readonly string[];
  description: string;
}

export interface TokenStateMeta {
  id: TokenLifecycleState;
  label: string;
  ttlLabel: string;
  summary: string;
  tone: StepTone;
}

export interface ProtectedSurface {
  id: string;
  code: string;
  name: string;
  method: 'GET' | 'POST' | 'PUT' | 'PATCH';
  endpoint: string;
  surface: string;
  requiredRole: string;
  requiredScope: string;
  description: string;
}

export interface SimulatedJwtClaims {
  token_use: 'simulated_demo_only';
  iss: string;
  aud: string;
  tid: string;
  sub: string;
  preferred_username: string;
  roles: readonly string[];
  scp: string;
  iat: number;
  exp: number;
  ttl_seconds: number;
}

export interface DispatchEvaluation {
  surfaceId: string;
  outcomeCode: string;
  tone: StepTone;
  allowed: boolean;
  hostGuardDecision: string;
  queueBehavior: string;
  gatewayDecision: string;
}

export interface RejectedAlternative {
  option: string;
  reason: string;
}

export interface AuthAdr {
  id: string;
  code: string;
  status: 'ACCEPTED';
  title: string;
  summary: string;
  context: string;
  decision: string;
  consequences: readonly string[];
  rejectedAlternatives: readonly RejectedAlternative[];
}

export const AUTH_ACTORS: readonly AuthActor[] = [
  {
    id: 'remote-ui',
    code: 'A-01',
    label: 'Remote UI',
    subtitle: 'MFE / Feature App',
    centerX: 84,
  },
  {
    id: 'auth-broker',
    code: 'A-02',
    label: 'Host Auth Broker',
    subtitle: 'In-Memory Cache',
    centerX: 247,
  },
  {
    id: 'refresh-queue',
    code: 'A-03',
    label: '401 Refresh Queue',
    subtitle: 'Single-Flight Lock',
    centerX: 410,
  },
  {
    id: 'idp',
    code: 'A-04',
    label: 'OIDC / Entra IdP',
    subtitle: 'MSAL Authority',
    centerX: 573,
  },
  {
    id: 'api-gateway',
    code: 'A-05',
    label: 'API Gateway',
    subtitle: 'JWT & RBAC Edge',
    centerX: 736,
  },
];

export const AUTH_SCENARIOS: readonly AuthFlowScenario[] = [
  {
    id: 'authenticated-call',
    code: 'SC-01',
    shortLabel: 'Valid Call',
    title: 'Authenticated Call with In-Memory Token',
    badge: '200 OK',
    tone: 'ok',
    summary:
      'Happy path when the Host Auth Broker holds a fresh access token in JavaScript memory with more than 60 seconds left before expiry.',
    keyInvariant:
      'Remote modules request a token through a typed broker interface and never read or persist raw JWTs in browser storage.',
    steps: [
      {
        step: 1,
        from: 'remote-ui',
        to: 'auth-broker',
        label: 'getToken(analytics.read)',
        tone: 'trace',
        detail:
          'Remote UI requests an access token for the analytics.read scope via the Host Shell auth accessor.',
      },
      {
        step: 2,
        from: 'auth-broker',
        to: 'auth-broker',
        label: 'Cache hit: exp > 60s',
        tone: 'ok',
        detail:
          'Host Auth Broker verifies the in-memory token has more than 60 seconds remaining before clock-skew expiry.',
      },
      {
        step: 3,
        from: 'auth-broker',
        to: 'remote-ui',
        label: 'In-memory Bearer JWT',
        tone: 'ok',
        dashed: true,
        detail:
          'Broker returns the short-lived access token directly from memory with zero extra IdP round-trips.',
      },
      {
        step: 4,
        from: 'remote-ui',
        to: 'api-gateway',
        label: 'GET /api/analytics + Bearer',
        tone: 'trace',
        detail:
          'HTTP client attaches the Authorization: Bearer header and dispatches the request to the API Gateway.',
      },
      {
        step: 5,
        from: 'api-gateway',
        to: 'api-gateway',
        label: 'Verify sig, aud & RBAC',
        tone: 'trace',
        detail:
          'API Gateway validates JWT signature, audience, expiry, and required RBAC scopes before routing downstream.',
      },
      {
        step: 6,
        from: 'api-gateway',
        to: 'remote-ui',
        label: '200 OK (scoped data)',
        status: '200',
        tone: 'ok',
        dashed: true,
        detail:
          'Gateway returns 200 OK with scoped analytics data and remote state updates cleanly.',
      },
    ],
  },
  {
    id: 'silent-refresh',
    code: 'SC-02',
    shortLabel: 'Silent Refresh',
    title: 'Proactive Silent Refresh Before Expiry',
    badge: 'PROACTIVE',
    tone: 'signal',
    summary:
      'When an in-memory access token enters the 60-second expiry window, the Host Auth Broker renews it silently before the API call fails.',
    keyInvariant:
      'Proactive renewal inside a clock-skew buffer avoids user-visible 401 interruptions during active sessions.',
    steps: [
      {
        step: 1,
        from: 'remote-ui',
        to: 'auth-broker',
        label: 'getToken(survey.write)',
        tone: 'trace',
        detail:
          'Remote UI initiates a write action and requests a scoped access token from the Host Auth Broker.',
      },
      {
        step: 2,
        from: 'auth-broker',
        to: 'auth-broker',
        label: 'Expiry < 60s skew window',
        tone: 'signal',
        detail:
          'Broker detects the cached token has under 60 seconds left and marks it eligible for proactive silent refresh.',
      },
      {
        step: 3,
        from: 'auth-broker',
        to: 'idp',
        label: 'acquireTokenSilent (PKCE)',
        tone: 'signal',
        detail:
          'Broker invokes MSAL acquireTokenSilent against OIDC / Entra IdP using the active refresh grant or hidden iframe.',
      },
      {
        step: 4,
        from: 'idp',
        to: 'auth-broker',
        label: 'Fresh short-lived JWT',
        status: 'REFRESHED',
        tone: 'ok',
        dashed: true,
        detail:
          'Identity provider issues a fresh access token; Host Auth Broker atomically updates its in-memory cache.',
      },
      {
        step: 5,
        from: 'auth-broker',
        to: 'remote-ui',
        label: 'Updated Bearer JWT',
        tone: 'ok',
        dashed: true,
        detail:
          'Remote UI receives the renewed token transparently without losing form state or interrupting navigation.',
      },
      {
        step: 6,
        from: 'remote-ui',
        to: 'api-gateway',
        label: 'POST /api/surveys -> 200 OK',
        status: '200',
        tone: 'ok',
        detail:
          'Mutation executes against the API Gateway with the renewed Bearer token and succeeds with 200 OK.',
      },
    ],
  },
  {
    id: 'refresh-storm',
    code: 'SC-03',
    shortLabel: '401 Storm Queue',
    title: 'Single-Flight 401 Queue Preventing Refresh Storms',
    badge: 'SINGLE-FLIGHT',
    tone: 'trace',
    summary:
      'Three micro-frontend widgets hit 401 simultaneously after a tab wakes from sleep. A single-flight mutex pauses all three, issues one refresh, and replays cleanly.',
    keyInvariant:
      'At most one refresh request is in flight at any instant, eliminating token rotation races and IdP rate-limit cascades.',
    steps: [
      {
        step: 1,
        from: 'remote-ui',
        to: 'api-gateway',
        label: '3x parallel calls (expired)',
        tone: 'trace',
        detail:
          'BDR, NBA, and Rules remotes wake after laptop sleep and dispatch 3 concurrent API calls with a stale token.',
      },
      {
        step: 2,
        from: 'api-gateway',
        to: 'refresh-queue',
        label: '3x 401 Unauthorized',
        status: '3x 401',
        tone: 'warn',
        dashed: true,
        detail:
          'API Gateway rejects all 3 calls with 401 Unauthorized; the shared HTTP interceptor routes them to the 401 Refresh Queue.',
      },
      {
        step: 3,
        from: 'refresh-queue',
        to: 'refresh-queue',
        label: 'Lock mutex, park 3 promises',
        status: 'LOCK',
        tone: 'signal',
        detail:
          'First 401 acquires the single-flight refresh promise; the remaining 2 callers subscribe to the same pending promise.',
      },
      {
        step: 4,
        from: 'refresh-queue',
        to: 'idp',
        label: '1x single-flight refresh',
        tone: 'signal',
        detail:
          'Queue triggers exactly one silent refresh call to OIDC / Entra IdP instead of three competing token requests.',
      },
      {
        step: 5,
        from: 'idp',
        to: 'refresh-queue',
        label: '1x fresh access token',
        tone: 'ok',
        dashed: true,
        detail:
          'IdP returns a single fresh access token; the broker updates memory and releases the waiting promise queue.',
      },
      {
        step: 6,
        from: 'refresh-queue',
        to: 'api-gateway',
        label: 'Replay 3 calls -> 3x 200 OK',
        status: '3x 200',
        tone: 'ok',
        detail:
          'Interceptor retries each queued request once with the new Bearer header; all 3 remotes resolve cleanly.',
      },
    ],
  },
  {
    id: 'rbac-denied',
    code: 'SC-04',
    shortLabel: 'RBAC Denied',
    title: 'Defense-in-Depth RBAC Enforcement (UI + Gateway)',
    badge: '403 DEFENSE',
    tone: 'warn',
    summary:
      'An authenticated Viewer attempts to access a privileged IAM workflow. Host UI guards block the route for UX clarity, and the API Gateway independently enforces 403.',
    keyInvariant:
      'Frontend RBAC guards improve UX and prevent accidental navigation, while server claim validation remains the true security boundary.',
    steps: [
      {
        step: 1,
        from: 'remote-ui',
        to: 'auth-broker',
        label: 'hasClaim(tenant.admin)?',
        tone: 'trace',
        detail:
          'Host route guard checks whether the active Viewer session includes the tenant.admin role and iam.admin scope.',
      },
      {
        step: 2,
        from: 'auth-broker',
        to: 'remote-ui',
        label: 'Denied: role is Viewer',
        status: 'BLOCKED',
        tone: 'warn',
        dashed: true,
        detail:
          'Auth Broker confirms the decoded claims only grant platform.viewer and analytics.read.',
      },
      {
        step: 3,
        from: 'remote-ui',
        to: 'remote-ui',
        label: 'Guard hides admin route',
        tone: 'signal',
        detail:
          'Host shell refuses to load the privileged IAM remote bundle and displays an explicit permission boundary state.',
      },
      {
        step: 4,
        from: 'remote-ui',
        to: 'api-gateway',
        label: 'Direct probe: PATCH /api/iam',
        tone: 'warn',
        detail:
          'Even if a caller bypasses the UI and sends the valid Viewer JWT directly to the IAM endpoint, defense-in-depth holds.',
      },
      {
        step: 5,
        from: 'api-gateway',
        to: 'api-gateway',
        label: 'Reject missing iam.admin',
        tone: 'warn',
        detail:
          'API Gateway independently evaluates signed JWT roles and scopes against the endpoint policy and logs the attempt.',
      },
      {
        step: 6,
        from: 'api-gateway',
        to: 'remote-ui',
        label: '403 Forbidden (audited)',
        status: '403',
        tone: 'warn',
        dashed: true,
        detail:
          'Gateway responds 403 Forbidden without invoking the 401 refresh queue because identity is valid but unauthorized.',
      },
    ],
  },
  {
    id: 'session-expired',
    code: 'SC-05',
    shortLabel: 'Session Revoked',
    title: 'Revoked Refresh Grant & Safe Re-Auth Redirect',
    badge: 'SAFE LOGOUT',
    tone: 'warn',
    summary:
      'When an admin revokes a session or a refresh grant expires, the queue flushes cleanly, preserves the return URL, and redirects once without retry loops.',
    keyInvariant:
      'Terminal auth failures must reject queued callers deterministically and never re-trigger an infinite 401 retry cycle.',
    steps: [
      {
        step: 1,
        from: 'remote-ui',
        to: 'api-gateway',
        label: 'GET /api/rules (stale JWT)',
        tone: 'trace',
        detail:
          'Remote UI sends a request after an enterprise session revocation event invalidates the user grant.',
      },
      {
        step: 2,
        from: 'api-gateway',
        to: 'refresh-queue',
        label: '401 Unauthorized',
        status: '401',
        tone: 'warn',
        dashed: true,
        detail:
          'Gateway returns 401 and the interceptor hands control to the single-flight refresh queue.',
      },
      {
        step: 3,
        from: 'refresh-queue',
        to: 'idp',
        label: 'acquireTokenSilent()',
        tone: 'signal',
        detail:
          'Queue makes a single attempt to renew the session silently against OIDC / Entra IdP.',
      },
      {
        step: 4,
        from: 'idp',
        to: 'refresh-queue',
        label: '400 invalid_grant (revoked)',
        status: 'REVOKED',
        tone: 'warn',
        dashed: true,
        detail:
          'IdP rejects the refresh grant with interaction_required / invalid_grant.',
      },
      {
        step: 5,
        from: 'refresh-queue',
        to: 'auth-broker',
        label: 'Flush queue & purge cache',
        tone: 'warn',
        detail:
          'Queue rejects all waiting callers once, releases the mutex, and instructs the broker to purge in-memory tokens.',
      },
      {
        step: 6,
        from: 'auth-broker',
        to: 'remote-ui',
        label: 'Save returnUrl -> login',
        status: 'REDIRECT',
        tone: 'signal',
        dashed: true,
        detail:
          'Host broker validates an internal same-origin returnUrl and initiates a single interactive login redirect.',
      },
    ],
  },
];

export const SIMULATOR_ROLES: readonly SimulatorRole[] = [
  {
    id: 'viewer',
    label: 'Viewer',
    persona: 'Read-Only Analyst',
    subject: 'demo-uid-viewer-104',
    roles: ['platform.viewer'],
    scopes: ['analytics.read'],
    description:
      'Can inspect analytics dashboards. Blocked from authoring surveys, publishing rules, or editing tenant IAM.',
  },
  {
    id: 'editor',
    label: 'Editor',
    persona: 'Domain Author',
    subject: 'demo-uid-editor-208',
    roles: ['platform.viewer', 'content.editor'],
    scopes: ['analytics.read', 'survey.write'],
    description:
      'Can view analytics and author survey drafts. Blocked from production rule releases and tenant IAM mutations.',
  },
  {
    id: 'admin',
    label: 'Org Admin',
    persona: 'Platform Administrator',
    subject: 'demo-uid-admin-901',
    roles: [
      'platform.viewer',
      'content.editor',
      'rules.publisher',
      'tenant.admin',
    ],
    scopes: ['analytics.read', 'survey.write', 'rules.publish', 'iam.admin'],
    description:
      'Full platform governance privileges across analytics, survey authoring, rules publishing, and tenant IAM.',
  },
];

export const TOKEN_STATES: readonly TokenStateMeta[] = [
  {
    id: 'valid',
    label: 'Valid',
    ttlLabel: '28m left',
    summary: 'Fresh in-memory token outside the 60s skew buffer.',
    tone: 'ok',
  },
  {
    id: 'expiring',
    label: 'Expiring < 60s',
    ttlLabel: '42s left',
    summary: 'Inside proactive silent-refresh window (single-flight queue).',
    tone: 'signal',
  },
  {
    id: 'expired',
    label: 'Expired / Revoked',
    ttlLabel: '0s left',
    summary: 'Token expired and refresh grant rejected (re-auth required).',
    tone: 'warn',
  },
];

export const PROTECTED_SURFACES: readonly ProtectedSurface[] = [
  {
    id: 'analytics-read',
    code: 'EP-01',
    name: 'Analytics Dashboard',
    method: 'GET',
    endpoint: '/api/v1/analytics/summary',
    surface: 'Analytics Remote',
    requiredRole: 'platform.viewer',
    requiredScope: 'analytics.read',
    description: 'Read-only KPI feed available to any authenticated platform member.',
  },
  {
    id: 'survey-write',
    code: 'EP-02',
    name: 'Survey Authoring',
    method: 'POST',
    endpoint: '/api/v1/surveys/draft',
    surface: 'Survey Management Remote',
    requiredRole: 'content.editor',
    requiredScope: 'survey.write',
    description: 'Creates or updates survey definitions for domain editors and admins.',
  },
  {
    id: 'rules-publish',
    code: 'EP-03',
    name: 'Rules Engine Publish',
    method: 'PUT',
    endpoint: '/api/v1/rules/release',
    surface: 'Rules Engine Remote',
    requiredRole: 'rules.publisher',
    requiredScope: 'rules.publish',
    description: 'Promotes validated business rules into active execution pipelines.',
  },
  {
    id: 'iam-patch',
    code: 'EP-04',
    name: 'Tenant IAM & Roles',
    method: 'PATCH',
    endpoint: '/api/v1/tenant/iam/roles',
    surface: 'Admin Shell IAM Guard',
    requiredRole: 'tenant.admin',
    requiredScope: 'iam.admin',
    description: 'Modifies tenant role assignments and RBAC policy bindings.',
  },
];

/**
 * Deterministic epoch used for simulated demo JWT payloads so SSR HTML and
 * client hydration always match byte-for-byte with zero hydration drift.
 */
const DEMO_REFERENCE_IAT = 1740000000;

export function buildSimulatedJwtClaims(
  roleId: SimulatorRoleId,
  tokenState: TokenLifecycleState,
): SimulatedJwtClaims {
  const role =
    SIMULATOR_ROLES.find((item) => item.id === roleId) ?? SIMULATOR_ROLES[0];

  const ttlSeconds =
    tokenState === 'valid' ? 1680 : tokenState === 'expiring' ? 42 : 0;

  const exp =
    tokenState === 'expired'
      ? DEMO_REFERENCE_IAT - 120
      : DEMO_REFERENCE_IAT + ttlSeconds;

  return {
    token_use: 'simulated_demo_only',
    iss: 'https://login.microsoftonline.com/demo-tenant-0000/v2.0',
    aud: 'api://enterprise-admin-platform-demo',
    tid: 'demo-tenant-0000-0000-000000000000',
    sub: role.subject,
    preferred_username: `${role.id}@demo.example`,
    roles: role.roles,
    scp: role.scopes.join(' '),
    iat: DEMO_REFERENCE_IAT,
    exp,
    ttl_seconds: ttlSeconds,
  };
}

export function evaluateSurfaceDispatch(
  roleId: SimulatorRoleId,
  tokenState: TokenLifecycleState,
  surface: ProtectedSurface,
): DispatchEvaluation {
  const role =
    SIMULATOR_ROLES.find((item) => item.id === roleId) ?? SIMULATOR_ROLES[0];

  if (tokenState === 'expired') {
    return {
      surfaceId: surface.id,
      outcomeCode: '401 -> Re-Auth Required',
      tone: 'warn',
      allowed: false,
      hostGuardDecision:
        'Session invalid: no active token and silent refresh grant revoked.',
      queueBehavior:
        'Single-flight queue flushed once; returnUrl captured for interactive login.',
      gatewayDecision:
        '401 Unauthorized (rejected at JWT validation before RBAC evaluation).',
    };
  }

  const hasRole = role.roles.includes(surface.requiredRole);
  const hasScope = role.scopes.includes(surface.requiredScope);

  if (!hasRole || !hasScope) {
    return {
      surfaceId: surface.id,
      outcomeCode: '403 RBAC Denied',
      tone: 'warn',
      allowed: false,
      hostGuardDecision: `Blocked by Host RBAC Guard: ${role.label} lacks ${surface.requiredRole} (${surface.requiredScope}).`,
      queueBehavior:
        'Bypassed 401 queue: identity token is valid, so refreshing will not grant missing privileges.',
      gatewayDecision:
        '403 Forbidden (defense-in-depth server claim check independently denied request).',
    };
  }

  if (tokenState === 'expiring') {
    return {
      surfaceId: surface.id,
      outcomeCode: '202 Queued -> Silent Refresh -> 200 OK',
      tone: 'signal',
      allowed: true,
      hostGuardDecision: `Claims verified (${surface.requiredRole}); detected < 60s skew window.`,
      queueBehavior:
        'Parked inside single-flight mutex, renewed once via acquireTokenSilent, and replayed cleanly.',
      gatewayDecision: `200 OK (${surface.method} ${surface.endpoint} accepted with renewed Bearer token).`,
    };
  }

  return {
    surfaceId: surface.id,
    outcomeCode: '200 OK',
    tone: 'ok',
    allowed: true,
    hostGuardDecision: `Allowed: ${role.label} satisfies ${surface.requiredRole} and ${surface.requiredScope}.`,
    queueBehavior:
      'Direct in-memory cache hit (0 refresh round-trips, 0 queue overhead).',
    gatewayDecision: `200 OK (${surface.method} ${surface.endpoint} verified signature, aud, and scopes).`,
  };
}

export const AUTH_ADRS: readonly AuthAdr[] = [
  {
    id: 'adr-01',
    code: 'ADR-01',
    status: 'ACCEPTED',
    title: 'In-Memory Access Tokens + Silent Refresh over localStorage JWTs',
    summary:
      'Keep short-lived access tokens strictly in closure/module memory and renew silently rather than persisting bearer tokens in localStorage.',
    context:
      'Enterprise admin portals aggregate third-party analytics, design packages, and multiple micro-frontends inside one browser origin. Any XSS vulnerability or compromised dependency can read window.localStorage synchronously and exfiltrate long-lived bearer tokens.',
    decision:
      'Store short-lived OAuth/OIDC access tokens only in JavaScript memory inside the Host Auth Broker. Rely on MSAL silent refresh (HttpOnly IdP session cookie or rotating refresh grant) to rehydrate tokens cleanly on page reload.',
    consequences: [
      'Dramatically reduces token exfiltration blast radius from persistent storage scraping.',
      'Adds a lightweight silent token acquisition step on cold tab reloads, mitigated by proactive loading states.',
      'Requires explicit handling of third-party cookie restrictions when using hidden-iframe silent flows.',
    ],
    rejectedAlternatives: [
      {
        option: 'Persist access tokens in localStorage',
        reason:
          'Readable by any script executing on the origin, turning any transient XSS into persistent session theft.',
      },
      {
        option: 'Use sessionStorage per tab',
        reason:
          'Still synchronously accessible to XSS scripts in the tab and breaks seamless multi-tab session continuity.',
      },
    ],
  },
  {
    id: 'adr-02',
    code: 'ADR-02',
    status: 'ACCEPTED',
    title: 'Centralized Host Shell Auth Broker over Per-Remote Auth SDKs',
    summary:
      'Own MSAL initialization, token caching, and session lifecycle in the Host Shell and expose a narrow read-only contract to remotes.',
    context:
      'In a federated platform hosting BDR, NBA, Survey Management, and Rules Engine remotes, letting each remote instantiate its own MSAL/OIDC client leads to duplicated redirect loops, conflicting token caches, and inconsistent RBAC checks.',
    decision:
      'Centralize the MSAL instance inside the Admin Shell host container. Remotes receive a typed auth contract (getAccessToken, hasPermission, userClaims) via Module Federation shared context and never bootstrap IdP redirects directly.',
    consequences: [
      'Guarantees one authoritative session state and single token cache across every mounted micro-frontend.',
      'Enables seamless identity provider migrations (such as Okta to MSAL) without rewriting individual remote applications.',
      'Requires disciplined semantic versioning of the shared auth context contract between host and remotes.',
    ],
    rejectedAlternatives: [
      {
        option: 'Independent auth SDK per micro-frontend',
        reason:
          'Causes competing OIDC state nonces, duplicate silent-refresh iframes, and inconsistent logout behavior.',
      },
      {
        option: 'Passing raw JWTs through URL query parameters or global window properties',
        reason:
          'Leaks credentials into browser history, telemetry logs, and untrusted global scope.',
      },
    ],
  },
  {
    id: 'adr-03',
    code: 'ADR-03',
    status: 'ACCEPTED',
    title: 'Single-Flight 401 Request Queue to Eliminate Refresh Storms',
    summary:
      'Coordinate concurrent 401 responses behind a single in-flight refresh promise and replay queued requests once with the fresh token.',
    context:
      'Dashboards routinely fire 3 to 8 parallel API queries when a user returns to an idle tab whose access token just expired. Without coordination, each 401 triggers a separate refresh request, tripping IdP rate limits and causing refresh-token rotation collisions.',
    decision:
      'Introduce a shared single-flight refresh mutex inside the HTTP interceptor. The first 401 initiates one acquireTokenSilent call while subsequent 401s await the same promise, replay once on success, or flush together on terminal auth failure.',
    consequences: [
      'Reduces N concurrent token expiries to exactly 1 IdP refresh request (zero thundering herd).',
      'Prevents race conditions under strict refresh-token rotation policies where reusing an already-rotated grant revokes the session.',
      'Enforces a strict single-retry cap per request to eliminate infinite 401 retry loops.',
    ],
    rejectedAlternatives: [
      {
        option: 'Per-request independent retry on 401',
        reason:
          'Produces concurrent refresh storms and triggers false session revocations under rotating refresh tokens.',
      },
      {
        option: 'Immediate full-page redirect on the first 401',
        reason:
          'Destroys unsaved editor state whenever a routine access-token expiry occurs mid-workflow.',
      },
    ],
  },
  {
    id: 'adr-04',
    code: 'ADR-04',
    status: 'ACCEPTED',
    title: 'Defense-in-Depth: UI Route Guards Paired with Server Claim Enforcement',
    summary:
      'Enforce RBAC in the Host Shell for clear UX while treating API Gateway cryptographic claim verification as the non-negotiable security boundary.',
    context:
      'Client-side route and button guards can always be bypassed via browser DevTools or direct HTTP requests. Conversely, relying solely on backend 403 errors creates jarring dead-end UX and downloads privileged remote bundles unnecessarily.',
    decision:
      'Pair declarative Host RBAC guards (preventing unauthorized remote bundle loads and hiding unavailable mutations) with mandatory server-side JWT signature, audience, role, and scope validation at the API Gateway on every request.',
    consequences: [
      'Unauthorized users never download privileged admin remote chunks and receive clear, immediate UX feedback.',
      'Direct API probing with a valid lower-privilege token still fails closed with an audited 403 Forbidden.',
      'Requires keeping frontend capability names synchronized with canonical backend role/scope schemas.',
    ],
    rejectedAlternatives: [
      {
        option: 'Frontend-only role checks without server enforcement',
        reason:
          'Trivially bypassed by direct API calls; unacceptable for enterprise multi-tenant security.',
      },
      {
        option: 'Backend-only checks with unconstrained UI routes',
        reason:
          'Exposes privileged UI metadata/bundles and degrades user experience with unexpected 403 failures after form submission.',
      },
    ],
  },
];
