/**
 * NDA-free Reference Architecture Blueprint data for BP-02:
 * Schema-Driven Dynamic UI & Conditional Form Engine (`/blueprints/schema-driven-ui-engine`).
 */

export type SchemaFieldType =
  | 'text'
  | 'email'
  | 'select'
  | 'radio'
  | 'rating'
  | 'textarea'
  | 'checkbox'
  | 'banner';

export type VisibilityOperator = 'eq' | 'neq' | 'lte' | 'gte' | 'includes';

export type FieldValue = string | number | boolean;

export interface VisibilityRule {
  fieldId: string;
  operator: VisibilityOperator;
  value: FieldValue;
  label: string;
}

export interface ValidationRule {
  required?: boolean;
  minLength?: number;
  email?: boolean;
}

export interface FieldOption {
  value: string;
  label: string;
}

export interface SchemaField {
  id: string;
  /** Stable export/analytics key decoupled from UI display order (ADR-04). */
  key: string;
  type: SchemaFieldType;
  label: string;
  description?: string;
  placeholder?: string;
  options?: readonly FieldOption[];
  visible: boolean;
  ruleEnabled: boolean;
  visibilityRule?: VisibilityRule;
  validation?: ValidationRule;
  bannerTag?: string;
  bannerTone?: 'signal' | 'trace' | 'ok';
}

export type SchemaPresetId =
  | 'b2b-survey'
  | 'enterprise-onboarding'
  | 'cms-landing-composer';

export interface SchemaPreset {
  id: SchemaPresetId;
  code: string;
  shortLabel: string;
  title: string;
  routePath: string;
  submitLabel: string;
  summary: string;
  fields: readonly SchemaField[];
  initialValues: Record<string, FieldValue>;
}

export interface PipelineStageSpec {
  id: string;
  code: string;
  label: string;
  subtitle: string;
  detail: string;
  guarantee: string;
  x: number;
  accent: 'trace' | 'signal' | 'ok';
}

export interface SchemaAdr {
  id: string;
  code: string;
  status: 'ACCEPTED';
  title: string;
  summary: string;
  context: string;
  decision: string;
  consequences: readonly string[];
  rejectedAlternatives: readonly { option: string; reason: string }[];
}

export interface SchemaSubmission {
  id: number;
  presetLabel: string;
  timestampLabel: string;
  payload: Record<string, FieldValue>;
}

export const SCHEMA_PIPELINE_STAGES: readonly PipelineStageSpec[] = [
  {
    id: 'contract',
    code: 'ST-01',
    label: 'JSON Schema Contract',
    subtitle: 'Versioned AST + Keys',
    detail:
      'Headless CMS or authoring studio publishes a declarative JSON payload with stable field keys, widget types, and semantic version headers.',
    guarantee:
      'Zero executable code in payloads; every block carries an immutable analytics key decoupled from display order.',
    x: 16,
    accent: 'trace',
  },
  {
    id: 'registry',
    code: 'ST-02',
    label: 'Component Registry',
    subtitle: 'Typed Widget Map',
    detail:
      'Maps declarative widget types (text, rating, radio, banner) to audited Design System primitives behind an explicit unknown-widget fallback boundary.',
    guarantee:
      'Unsupported or future widget types degrade to a safe diagnostic placeholder instead of crashing the entire page.',
    x: 176,
    accent: 'signal',
  },
  {
    id: 'dag',
    code: 'ST-03',
    label: 'DAG Rule Evaluator',
    subtitle: 'Pure Predicate Graph',
    detail:
      'Evaluates declarative visibility predicates (eq, neq, lte, gte, includes) in topological order with zero eval() or dynamic Function execution.',
    guarantee:
      'Deterministic mounting/unmounting of conditional branches with compile-time and authoring-time cycle rejection.',
    x: 336,
    accent: 'trace',
  },
  {
    id: 'validation',
    code: 'ST-04',
    label: 'Validation Gate',
    subtitle: 'Active-Branch Schema',
    detail:
      'Validates required fields, email formats, and min-length constraints strictly against currently mounted fields so hidden branches never block submit.',
    guarantee:
      'Authoring lints catch broken rule references early while runtime validation enforces clean submission payloads.',
    x: 496,
    accent: 'signal',
  },
  {
    id: 'surface',
    code: 'ST-05',
    label: 'Live Surface & Export',
    subtitle: 'UI + JSON / CSV Feed',
    detail:
      'Renders the interactive enterprise form or CMS layout and emits normalized payloads keyed by stable field keys for downstream analytics and CSV/JSON export.',
    guarantee:
      'Reordering or toggling blocks never corrupts export column alignment or downstream telemetry pipelines.',
    x: 656,
    accent: 'ok',
  },
];

export const SCHEMA_PRESETS: readonly SchemaPreset[] = [
  {
    id: 'b2b-survey',
    code: 'PR-01',
    shortLabel: 'B2B Customer Survey',
    title: 'B2B Customer Feedback Survey',
    routePath: '/forms/b2b-customer-survey',
    submitLabel: 'Submit Survey Response',
    summary:
      'Rating score (1 to 5) dynamically branches between friction remediation fields (rating <= 3) and advocacy opt-in (rating >= 4).',
    fields: [
      {
        id: 'rating',
        key: 'nps_satisfaction_score',
        type: 'rating',
        label: 'Overall Platform Experience (1 to 5)',
        description:
          'Select 1 to 3 to reveal friction remediation questions, or 4 to 5 to reveal the advocacy opt-in.',
        visible: true,
        ruleEnabled: false,
        validation: { required: true },
      },
      {
        id: 'frictionArea',
        key: 'primary_friction_area',
        type: 'select',
        label: 'Primary Friction Area',
        description: 'Conditionally mounted when satisfaction score is 3 or below.',
        options: [
          { value: 'onboarding', label: 'Initial Onboarding & SSO Setup' },
          { value: 'performance', label: 'Dashboard Load & Query Latency' },
          { value: 'reporting', label: 'Exports & Custom Analytics' },
          { value: 'support', label: 'Documentation & Support Turnaround' },
        ],
        visible: true,
        ruleEnabled: true,
        visibilityRule: {
          fieldId: 'rating',
          operator: 'lte',
          value: 3,
          label: 'rating <= 3',
        },
        validation: { required: true },
      },
      {
        id: 'remediationNotes',
        key: 'remediation_notes',
        type: 'textarea',
        label: 'Remediation Notes',
        placeholder: 'Describe what blocked your team (at least 10 characters)...',
        visible: true,
        ruleEnabled: true,
        visibilityRule: {
          fieldId: 'rating',
          operator: 'lte',
          value: 3,
          label: 'rating <= 3',
        },
        validation: { required: true, minLength: 10 },
      },
      {
        id: 'advocacyOptIn',
        key: 'advocacy_testimonial_opt_in',
        type: 'checkbox',
        label: 'Advocacy / Testimonial Opt-In',
        description:
          'Open to sharing a brief product quote with our customer architecture team.',
        visible: true,
        ruleEnabled: true,
        visibilityRule: {
          fieldId: 'rating',
          operator: 'gte',
          value: 4,
          label: 'rating >= 4',
        },
      },
      {
        id: 'followupEmail',
        key: 'respondent_email',
        type: 'email',
        label: 'Work Email for Follow-Up',
        placeholder: 'architect@company.example',
        visible: true,
        ruleEnabled: false,
        validation: { required: true, email: true },
      },
      {
        id: 'contactConsent',
        key: 'privacy_consent_confirmed',
        type: 'checkbox',
        label: 'I confirm this response can be reviewed by the product engineering team.',
        visible: true,
        ruleEnabled: false,
        validation: { required: true },
      },
    ],
    initialValues: {
      rating: 3,
      frictionArea: 'performance',
      remediationNotes: '',
      advocacyOptIn: false,
      followupEmail: '',
      contactConsent: false,
    },
  },
  {
    id: 'enterprise-onboarding',
    code: 'PR-02',
    shortLabel: 'Enterprise Onboarding',
    title: 'Enterprise Workspace Onboarding',
    routePath: '/forms/workspace-onboarding',
    submitLabel: 'Provision Workspace',
    summary:
      'Selecting Enterprise tier dynamically reveals OIDC/SSO Tenant Domain and Data Residency Region without shipping custom form code.',
    fields: [
      {
        id: 'orgName',
        key: 'organization_name',
        type: 'text',
        label: 'Organization Name',
        placeholder: 'Acme Global Systems',
        visible: true,
        ruleEnabled: false,
        validation: { required: true, minLength: 2 },
      },
      {
        id: 'planTier',
        key: 'subscription_plan_tier',
        type: 'radio',
        label: 'Deployment Plan Tier',
        description:
          'Choose Enterprise to unlock OIDC/SSO domain federation and regional residency controls.',
        options: [
          { value: 'starter', label: 'Starter (Team Sandbox)' },
          { value: 'growth', label: 'Growth (Multi-Workspace)' },
          { value: 'enterprise', label: 'Enterprise (SSO + Residency)' },
        ],
        visible: true,
        ruleEnabled: false,
        validation: { required: true },
      },
      {
        id: 'ssoDomain',
        key: 'oidc_sso_tenant_domain',
        type: 'text',
        label: 'OIDC / SSO Tenant Domain',
        placeholder: 'corp.acme-systems.example',
        visible: true,
        ruleEnabled: true,
        visibilityRule: {
          fieldId: 'planTier',
          operator: 'eq',
          value: 'enterprise',
          label: "plan === 'enterprise'",
        },
        validation: { required: true, minLength: 4 },
      },
      {
        id: 'dataResidency',
        key: 'data_residency_region',
        type: 'select',
        label: 'Data Residency Region',
        options: [
          { value: 'us-east', label: 'US East (Virginia)' },
          { value: 'eu-central', label: 'EU Central (Frankfurt - GDPR)' },
          { value: 'ap-south', label: 'Asia Pacific (Mumbai)' },
        ],
        visible: true,
        ruleEnabled: true,
        visibilityRule: {
          fieldId: 'planTier',
          operator: 'eq',
          value: 'enterprise',
          label: "plan === 'enterprise'",
        },
        validation: { required: true },
      },
      {
        id: 'adminEmail',
        key: 'workspace_admin_email',
        type: 'email',
        label: 'Primary Platform Admin Email',
        placeholder: 'admin@acme-systems.example',
        visible: true,
        ruleEnabled: false,
        validation: { required: true, email: true },
      },
    ],
    initialValues: {
      orgName: '',
      planTier: 'enterprise',
      ssoDomain: '',
      dataResidency: 'eu-central',
      adminEmail: '',
    },
  },
  {
    id: 'cms-landing-composer',
    code: 'PR-03',
    shortLabel: 'Headless CMS Composer',
    title: 'Headless CMS Page Composer',
    routePath: '/cms/page-composer-preview',
    submitLabel: 'Publish Contact Request',
    summary:
      'Toggle section visibility and reorder Hero, Feature Grid, Compliance Callout, and Contact CTA blocks live with zero code deployments.',
    fields: [
      {
        id: 'heroBanner',
        key: 'cms_block_hero_banner',
        type: 'banner',
        bannerTag: 'CMS BLOCK / HERO',
        bannerTone: 'signal',
        label: 'Hero Banner: Unified Cloud Operations',
        description:
          'Composable headline block driven by Headless CMS JSON schema with instant reorder support.',
        visible: true,
        ruleEnabled: false,
      },
      {
        id: 'featureGrid',
        key: 'cms_block_feature_grid',
        type: 'banner',
        bannerTag: 'CMS BLOCK / FEATURE GRID',
        bannerTone: 'trace',
        label: 'Feature Grid: Schema Validation, i18n & Edge Caching',
        description:
          'Three-column capability module mapped directly to the shared Design System component registry.',
        visible: true,
        ruleEnabled: false,
      },
      {
        id: 'complianceCallout',
        key: 'cms_block_compliance_callout',
        type: 'banner',
        bannerTag: 'CMS BLOCK / COMPLIANCE',
        bannerTone: 'ok',
        label: 'Compliance Callout: SOC 2, RBAC & Audit Trails',
        description:
          'Optional enterprise trust strip that content teams can hide or promote above the fold.',
        visible: true,
        ruleEnabled: false,
      },
      {
        id: 'enableCta',
        key: 'cms_toggle_contact_cta',
        type: 'checkbox',
        label: 'Display Enterprise Contact CTA Block',
        description: 'Uncheck to conditionally hide the Contact CTA module below.',
        visible: true,
        ruleEnabled: false,
      },
      {
        id: 'contactCta',
        key: 'cms_block_contact_cta',
        type: 'banner',
        bannerTag: 'CMS BLOCK / CONTACT CTA',
        bannerTone: 'signal',
        label: 'Contact CTA: Request an Architecture Review',
        description:
          'Conditionally rendered conversion module controlled by declarative rule evaluation.',
        visible: true,
        ruleEnabled: true,
        visibilityRule: {
          fieldId: 'enableCta',
          operator: 'eq',
          value: true,
          label: 'enableCta === true',
        },
      },
      {
        id: 'leadEmail',
        key: 'cms_cta_lead_email',
        type: 'email',
        label: 'Architecture Review Email',
        placeholder: 'team@enterprise.example',
        visible: true,
        ruleEnabled: true,
        visibilityRule: {
          fieldId: 'enableCta',
          operator: 'eq',
          value: true,
          label: 'enableCta === true',
        },
        validation: { required: true, email: true },
      },
    ],
    initialValues: {
      enableCta: true,
      leadEmail: '',
    },
  },
];

export function evaluateVisibilityRule(
  rule: VisibilityRule,
  values: Record<string, FieldValue>,
): boolean {
  const actual = values[rule.fieldId];
  switch (rule.operator) {
    case 'eq':
      return actual === rule.value;
    case 'neq':
      return actual !== rule.value;
    case 'lte':
      return Number(actual) <= Number(rule.value);
    case 'gte':
      return Number(actual) >= Number(rule.value);
    case 'includes':
      return String(actual ?? '').includes(String(rule.value));
    default:
      return true;
  }
}

export function isFieldMounted(
  field: SchemaField,
  values: Record<string, FieldValue>,
): boolean {
  if (!field.visible) return false;
  if (!field.ruleEnabled || !field.visibilityRule) return true;
  return evaluateVisibilityRule(field.visibilityRule, values);
}

const SIMPLE_EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateMountedFields(
  fields: readonly SchemaField[],
  values: Record<string, FieldValue>,
): Record<string, string> {
  const errors: Record<string, string> = {};

  for (const field of fields) {
    if (field.type === 'banner') continue;
    if (!isFieldMounted(field, values)) continue;
    const rule = field.validation;
    if (!rule) continue;

    const raw = values[field.id];

    if (rule.required) {
      if (field.type === 'checkbox') {
        if (raw !== true) {
          errors[field.id] = 'Required confirmation before submitting.';
          continue;
        }
      } else if (field.type === 'rating') {
        if (typeof raw !== 'number' || raw < 1 || raw > 5) {
          errors[field.id] = 'Select a rating between 1 and 5.';
          continue;
        }
      } else if (String(raw ?? '').trim().length === 0) {
        errors[field.id] = `${field.label} is required.`;
        continue;
      }
    }

    const strVal = String(raw ?? '').trim();
    if (rule.email && strVal.length > 0 && !SIMPLE_EMAIL_REGEX.test(strVal)) {
      errors[field.id] = 'Enter a valid email address (e.g. name@company.example).';
      continue;
    }

    if (
      rule.minLength &&
      strVal.length > 0 &&
      strVal.length < rule.minLength
    ) {
      errors[field.id] = `Enter at least ${rule.minLength} characters.`;
    }
  }

  return errors;
}

export function formatSubmissionsCsv(
  fields: readonly SchemaField[],
  submissions: readonly SchemaSubmission[],
): string {
  const dataFields = fields.filter((field) => field.type !== 'banner');
  const headers = ['submission_id', 'preset', ...dataFields.map((f) => f.key)];

  const escapeCell = (value: unknown): string => {
    const str = String(value ?? '');
    if (str.includes(',') || str.includes('"') || str.includes('\n')) {
      return `"${str.replace(/"/g, '""')}"`;
    }
    return str;
  };

  const rows = submissions.map((entry) => [
    entry.id,
    entry.presetLabel,
    ...dataFields.map((field) => entry.payload[field.key] ?? ''),
  ]);

  return [
    headers.map(escapeCell).join(','),
    ...rows.map((row) => row.map(escapeCell).join(',')),
  ].join('\n');
}

export const SCHEMA_ADRS: readonly SchemaAdr[] = [
  {
    id: 'schema-adr-01',
    code: 'ADR-01',
    status: 'ACCEPTED',
    title: 'Versioned Component Registry with Strict Fallback Boundaries',
    summary:
      'Map schema widget types through an explicit, versioned React registry with isolated fallback rendering for unknown or deprecated blocks.',
    context:
      'Headless CMS and survey authoring teams frequently introduce new block variants ahead of frontend deployment cycles. Direct unguarded dynamic lookups risk crashing entire pages when an unrecognized widget type arrives from the API.',
    decision:
      'Maintain a typed Component Registry indexed by widget type and schema major version. Wrap every rendered block inside a deterministic fallback check so unknown types log telemetry and degrade cleanly without breaking sibling sections.',
    consequences: [
      'Guarantees zero white-screen crashes when CMS schemas evolve independently of frontend release cadences.',
      'Keeps bundle sizes predictable by explicitly allowing lazy chunks only for heavy specialized widgets.',
      'Requires maintaining a documented contract between CMS content models and frontend registry entries.',
    ],
    rejectedAlternatives: [
      {
        option: 'Remote runtime JSX compilation or raw HTML injection',
        reason:
          'Introduces severe XSS exposure, defeats Design System governance, and bypasses accessibility testing.',
      },
      {
        option: 'Hard-coded per-campaign React pages',
        reason:
          'Creates engineering release bottlenecks for every layout tweak, section reorder, or survey iteration.',
      },
    ],
  },
  {
    id: 'schema-adr-02',
    code: 'ADR-02',
    status: 'ACCEPTED',
    title: 'Declarative DAG Conditional Rules over Arbitrary JS eval',
    summary:
      'Represent conditional visibility as a finite set of pure predicate operators validated as an acyclic dependency graph.',
    context:
      'Complex enterprise surveys and onboarding flows need dynamic branching (for example, showing SSO setup only for Enterprise plans). Allowing authors to paste raw JavaScript expressions creates XSS hazards and infinite evaluation loops.',
    decision:
      'Constrain visibility rules to a typed predicate AST (eq, neq, lte, gte, includes) referencing upstream field IDs. Validate the dependency graph as a DAG (directed acyclic graph) at authoring time and evaluate purely on render.',
    consequences: [
      'Eliminates eval(), new Function(), and CSP violations completely across enterprise security audits.',
      'Makes every visibility decision inspectable, serializable to JSON, and testable across web and backend validators.',
      'Complex domain calculations outside the operator set must be promoted into explicit named predicates.',
    ],
    rejectedAlternatives: [
      {
        option: 'Evaluating author-written JavaScript expression strings',
        reason:
          'Fails strict Content Security Policy (CSP) headers and opens injection vulnerabilities.',
      },
      {
        option: 'Imperative useEffect chains toggling sibling state',
        reason:
          'Produces fragile race conditions, flicker, and untraceable state synchronization bugs.',
      },
    ],
  },
  {
    id: 'schema-adr-03',
    code: 'ADR-03',
    status: 'ACCEPTED',
    title: 'Dual-Layer Schema Contracts: Authoring Lints + Runtime Validation',
    summary:
      'Enforce schema integrity both before publishing in the authoring studio and dynamically against mounted fields at submission time.',
    context:
      'If a hidden conditional field remains marked required unconditionally, users become trapped unable to submit valid forms. Conversely, skipping schema checks during authoring lets broken rule targets ship to production.',
    decision:
      'Split validation into two gates: authoring-time lint checks (validating unique field keys, non-cyclic rule targets, and supported widget types) plus runtime active-branch validation (validating only mounted fields on submit and mirroring rules on the API).',
    consequences: [
      'Users are never blocked by hidden conditional fields and receive clear inline validation feedback.',
      'Malformed schemas are caught before publish rather than surfacing in customer workflows.',
      'Both frontend and backend derive validation behavior from one shared schema definition.',
    ],
    rejectedAlternatives: [
      {
        option: 'Validating all schema fields regardless of visibility',
        reason:
          'Breaks conditional branching by demanding inputs for fields the user cannot see.',
      },
      {
        option: 'Client-only ad-hoc validation logic per form',
        reason:
          'Drifts from backend API expectations and duplicates validation bugs across teams.',
      },
    ],
  },
  {
    id: 'schema-adr-04',
    code: 'ADR-04',
    status: 'ACCEPTED',
    title: 'Stable Field Keys Decoupled from Display Order',
    summary:
      'Bind form values, analytics events, and CSV/JSON exports to immutable field keys rather than array indices or mutable labels.',
    context:
      'Content editors routinely reorder sections, rename question labels for clarity, or toggle blocks on and off mid-campaign. Coupling data persistence to display index or label text silently corrupts historical analytics and exports.',
    decision:
      'Assign every schema field an immutable machine key (such as nps_satisfaction_score or oidc_sso_tenant_domain) separate from its mutable label and display index. Reordering only mutates visual sequence.',
    consequences: [
      'Editors can safely reorder or reword prompts without breaking warehouse ETL jobs or CSV export schemas.',
      'Supports multi-lingual (i18n) label swaps while keeping one canonical reporting column per field.',
      'Requires treating field key renames as explicit versioned migrations.',
    ],
    rejectedAlternatives: [
      {
        option: 'Keying submission maps by display index or label text',
        reason:
          'Reordering or translating labels immediately misaligns export columns and reporting dashboards.',
      },
    ],
  },
];
