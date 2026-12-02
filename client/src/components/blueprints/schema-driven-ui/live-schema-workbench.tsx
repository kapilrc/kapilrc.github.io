import { useMemo, useState } from 'react';
import type React from 'react';
import {
  ArrowDown,
  ArrowUp,
  Check,
  CheckCircle2,
  Code2,
  Copy,
  Eye,
  EyeOff,
  FileJson,
  FileSpreadsheet,
  GitBranch,
  Globe,
  Layers,
  RotateCcw,
  Sparkles,
} from 'lucide-react';
import {
  SCHEMA_PRESETS,
  formatSubmissionsCsv,
  isFieldMounted,
  validateMountedFields,
  type FieldValue,
  type SchemaField,
  type SchemaPreset,
  type SchemaPresetId,
  type SchemaSubmission,
} from '@/data/blueprint-schema-ui';
import { cn } from '@/lib/utils';

type StudioTab = 'blocks' | 'json';
type ExportFormat = 'json' | 'csv';

function clonePresetFields(preset: SchemaPreset): SchemaField[] {
  return preset.fields.map((field) => ({ ...field }));
}

export default function LiveSchemaWorkbench(): React.JSX.Element {
  const [presetId, setPresetId] = useState<SchemaPresetId>('b2b-survey');
  const [studioTab, setStudioTab] = useState<StudioTab>('blocks');
  const [fields, setFields] = useState<SchemaField[]>(() =>
    clonePresetFields(SCHEMA_PRESETS[0]),
  );
  const [values, setValues] = useState<Record<string, FieldValue>>(() => ({
    ...SCHEMA_PRESETS[0].initialValues,
  }));
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submissions, setSubmissions] = useState<SchemaSubmission[]>([]);
  const [exportFormat, setExportFormat] = useState<ExportFormat | null>(null);
  const [copiedFormat, setCopiedFormat] = useState<ExportFormat | null>(null);
  const [liveStatus, setLiveStatus] = useState<string>('');

  const activePreset = useMemo(
    () =>
      SCHEMA_PRESETS.find((item) => item.id === presetId) ?? SCHEMA_PRESETS[0],
    [presetId],
  );

  const loadPreset = (nextId: SchemaPresetId) => {
    const nextPreset =
      SCHEMA_PRESETS.find((item) => item.id === nextId) ?? SCHEMA_PRESETS[0];
    setPresetId(nextPreset.id);
    setFields(clonePresetFields(nextPreset));
    setValues({ ...nextPreset.initialValues });
    setErrors({});
    setExportFormat(null);
    setCopiedFormat(null);
    setLiveStatus(`Loaded preset: ${nextPreset.title}.`);
  };

  const handleMoveField = (index: number, direction: -1 | 1) => {
    const target = index + direction;
    if (target < 0 || target >= fields.length) return;
    setFields((prev) => {
      const next = [...prev];
      const [moved] = next.splice(index, 1);
      if (!moved) return prev;
      next.splice(target, 0, moved);
      return next;
    });
    const movedField = fields[index];
    if (movedField) {
      setLiveStatus(
        `Moved ${movedField.label} ${direction === -1 ? 'up' : 'down'}. Stable key ${movedField.key} preserved.`,
      );
    }
  };

  const handleToggleVisible = (fieldId: string) => {
    setFields((prev) =>
      prev.map((field) =>
        field.id === fieldId ? { ...field, visible: !field.visible } : field,
      ),
    );
  };

  const handleToggleRule = (fieldId: string) => {
    setFields((prev) =>
      prev.map((field) =>
        field.id === fieldId
          ? { ...field, ruleEnabled: !field.ruleEnabled }
          : field,
      ),
    );
  };

  const handleValueChange = (fieldId: string, nextValue: FieldValue) => {
    setValues((prev) => ({ ...prev, [fieldId]: nextValue }));
    setErrors((prev) => {
      if (!prev[fieldId]) return prev;
      const copy = { ...prev };
      delete copy[fieldId];
      return copy;
    });
  };

  const handleFillSample = () => {
    if (presetId === 'b2b-survey') {
      setValues({
        rating: 2,
        frictionArea: 'performance',
        remediationNotes:
          'Query pagination stalls when filtering large regional reports.',
        advocacyOptIn: false,
        followupEmail: 'platform.lead@company.example',
        contactConsent: true,
      });
    } else if (presetId === 'enterprise-onboarding') {
      setValues({
        orgName: 'Northstar Systems',
        planTier: 'enterprise',
        ssoDomain: 'sso.northstar.example',
        dataResidency: 'eu-central',
        adminEmail: 'iam.admin@northstar.example',
      });
    } else {
      setValues({
        enableCta: true,
        leadEmail: 'architecture@northstar.example',
      });
    }
    setErrors({});
    setLiveStatus(`Filled valid sample data for ${activePreset.title}.`);
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validateMountedFields(fields, values);
    setErrors(validationErrors);

    const errorCount = Object.keys(validationErrors).length;
    if (errorCount > 0) {
      setLiveStatus(
        `Validation blocked submit: ${errorCount} mounted field${errorCount === 1 ? '' : 's'} need attention.`,
      );
      return;
    }

    const normalizedPayload: Record<string, FieldValue> = {};
    for (const field of fields) {
      if (field.type === 'banner') continue;
      if (!isFieldMounted(field, values)) continue;
      normalizedPayload[field.key] = values[field.id] ?? '';
    }

    const entry: SchemaSubmission = {
      id: submissions.length + 1,
      presetLabel: activePreset.shortLabel,
      timestampLabel: `SUB-0${submissions.length + 1}`,
      payload: normalizedPayload,
    };

    setSubmissions((prev) => [entry, ...prev.slice(0, 5)]);
    setLiveStatus(
      `Submission #${entry.id} validated and recorded with ${Object.keys(normalizedPayload).length} stable schema keys.`,
    );
  };

  const mountedFields = useMemo(
    () => fields.filter((field) => isFieldMounted(field, values)),
    [fields, values],
  );

  const liveSchemaJson = useMemo(
    () =>
      JSON.stringify(
        {
          schemaVersion: '2.0',
          preset: activePreset.id,
          route: activePreset.routePath,
          blocks: fields.map((field, order) => ({
            order: order + 1,
            id: field.id,
            key: field.key,
            type: field.type,
            visible: field.visible,
            ...(field.visibilityRule
              ? {
                  ruleEnabled: field.ruleEnabled,
                  when: {
                    fieldId: field.visibilityRule.fieldId,
                    op: field.visibilityRule.operator,
                    value: field.visibilityRule.value,
                  },
                }
              : {}),
            ...(field.validation ? { validation: field.validation } : {}),
          })),
        },
        null,
        2,
      ),
    [activePreset.id, activePreset.routePath, fields],
  );

  const exportSourceSubmissions = useMemo<SchemaSubmission[]>(() => {
    if (submissions.length > 0) return submissions;
    const currentPayload: Record<string, FieldValue> = {};
    for (const field of mountedFields) {
      if (field.type === 'banner') continue;
      currentPayload[field.key] = values[field.id] ?? '';
    }
    return [
      {
        id: 0,
        presetLabel: `${activePreset.shortLabel} (draft preview)`,
        timestampLabel: 'DRAFT',
        payload: currentPayload,
      },
    ];
  }, [activePreset.shortLabel, mountedFields, submissions, values]);

  const exportPreviewText = useMemo(() => {
    if (exportFormat === 'csv') {
      return formatSubmissionsCsv(fields, exportSourceSubmissions);
    }
    if (exportFormat === 'json') {
      return JSON.stringify(
        exportSourceSubmissions.map((item) => ({
          id: item.timestampLabel,
          preset: item.presetLabel,
          data: item.payload,
        })),
        null,
        2,
      );
    }
    return '';
  }, [exportFormat, exportSourceSubmissions, fields]);

  const handleCopyExport = async (format: ExportFormat) => {
    setExportFormat(format);
    const text =
      format === 'csv'
        ? formatSubmissionsCsv(fields, exportSourceSubmissions)
        : JSON.stringify(
            exportSourceSubmissions.map((item) => ({
              id: item.timestampLabel,
              preset: item.presetLabel,
              data: item.payload,
            })),
            null,
            2,
          );

    if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
      try {
        await navigator.clipboard.writeText(text);
        setCopiedFormat(format);
        setLiveStatus(`Copied ${format.toUpperCase()} export to clipboard.`);
        window.setTimeout(() => setCopiedFormat(null), 1800);
      } catch {
        setLiveStatus(`Opened ${format.toUpperCase()} export preview.`);
      }
    }
  };

  return (
    <section
      aria-labelledby="bp02-workbench-title"
      className="border-t border-line pt-10 sm:pt-12"
    >
      <div className="mb-6 max-w-3xl">
        <div className="mb-2 flex items-center gap-3">
          <span className="eyebrow text-signal">
            PLATE 02 / LIVE SCHEMA WORKBENCH &amp; MOCK APP
          </span>
          <span aria-hidden="true" className="h-px max-w-16 flex-1 bg-line" />
        </div>
        <h2
          id="bp02-workbench-title"
          className="font-display text-2xl font-semibold tracking-tight text-foreground sm:text-3xl"
        >
          Authoring Studio &amp; Real-Time Rendered Surface
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground sm:text-base">
          Reorder blocks, toggle visibility or conditional DAG rules on the
          left, and interact directly with the dynamically rendered enterprise
          form or CMS surface on the right.
        </p>
      </div>

      {/* Screen-reader live status */}
      <div className="sr-only" role="status" aria-live="polite" aria-atomic="true">
        {liveStatus}
      </div>

      {/* Preset Switcher Row */}
      <div className="mb-5 flex flex-wrap items-center justify-between gap-2.5">
        <div
          role="group"
          aria-label="Schema preset scenarios"
          className="flex max-w-full flex-wrap gap-2"
        >
          {SCHEMA_PRESETS.map((preset) => {
            const isSelected = preset.id === activePreset.id;
            return (
              <button
                key={preset.id}
                type="button"
                aria-pressed={isSelected}
                onClick={() => loadPreset(preset.id)}
                className={cn(
                  'inline-flex items-center gap-2 rounded-[var(--radius)] border px-3 py-2 font-mono text-xs transition-colors',
                  isSelected
                    ? 'border-signal bg-signal font-medium text-signal-foreground'
                    : 'border-line bg-card text-muted-foreground hover:border-signal/60 hover:text-foreground',
                )}
              >
                <span className="opacity-80">{preset.code}</span>
                <span>{preset.shortLabel}</span>
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={() => loadPreset(activePreset.id)}
          className="hairline inline-flex items-center gap-1.5 rounded-[var(--radius)] bg-card px-3 py-2 font-mono text-xs text-muted-foreground transition-colors hover:border-signal hover:text-foreground"
        >
          <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
          Reset Preset
        </button>
      </div>

      {/* Two-Pane Workbench */}
      <div className="grid grid-cols-1 items-start gap-5 lg:grid-cols-12">
        {/* Left Pane: Authoring Studio & Schema Contract */}
        <div className="hairline tick-corners min-w-0 rounded-[var(--radius)] bg-card/90 p-4 sm:p-5 lg:col-span-5">
          <div className="mb-3.5 flex flex-wrap items-center justify-between gap-2 border-b border-line pb-3">
            <span className="font-mono text-[11px] tracking-wider text-muted-foreground uppercase">
              AUTHORING STUDIO
            </span>
            <div
              role="group"
              aria-label="Authoring studio view"
              className="hairline inline-flex max-w-full flex-wrap rounded-[var(--radius-sm)] bg-background p-0.5"
            >
              <button
                type="button"
                aria-pressed={studioTab === 'blocks'}
                onClick={() => setStudioTab('blocks')}
                className={cn(
                  'inline-flex items-center gap-1 rounded-[var(--radius-sm)] px-2.5 py-1 font-mono text-[11px] transition-colors',
                  studioTab === 'blocks'
                    ? 'bg-signal font-medium text-signal-foreground'
                    : 'text-muted-foreground hover:text-foreground',
                )}
              >
                <Layers className="h-3 w-3" aria-hidden="true" />
                Blocks
              </button>
              <button
                type="button"
                aria-pressed={studioTab === 'json'}
                onClick={() => setStudioTab('json')}
                className={cn(
                  'inline-flex items-center gap-1 rounded-[var(--radius-sm)] px-2.5 py-1 font-mono text-[11px] transition-colors',
                  studioTab === 'json'
                    ? 'bg-signal font-medium text-signal-foreground'
                    : 'text-muted-foreground hover:text-foreground',
                )}
              >
                <Code2 className="h-3 w-3" aria-hidden="true" />
                JSON Schema
              </button>
            </div>
          </div>

          <p className="mb-3 text-xs leading-relaxed text-muted-foreground">
            {activePreset.summary}
          </p>

          {studioTab === 'blocks' ? (
            <ol className="space-y-2.5">
              {fields.map((field, index) => {
                const mounted = isFieldMounted(field, values);
                return (
                  <li
                    key={field.id}
                    className={cn(
                      'rounded-[var(--radius)] border p-3 transition-colors',
                      mounted
                        ? 'border-line bg-background/85'
                        : 'border-dashed border-line/70 bg-background/40 opacity-75',
                    )}
                  >
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-1.5 font-mono text-[10px]">
                          <span className="rounded-[var(--radius-sm)] border border-line bg-card px-1.5 py-0.5 text-trace uppercase">
                            {field.type}
                          </span>
                          <span className="text-muted-foreground break-all">
                            {field.key}
                          </span>
                        </div>
                        <p className="mt-1 font-display text-xs font-semibold text-foreground sm:text-sm">
                          {field.label}
                        </p>
                      </div>

                      <span
                        className={cn(
                          'shrink-0 rounded-[var(--radius-sm)] border px-1.5 py-0.5 font-mono text-[9.5px] uppercase',
                          mounted
                            ? 'border-ok/40 bg-ok/10 text-ok'
                            : 'border-line bg-muted text-muted-foreground',
                        )}
                      >
                        {mounted ? 'MOUNTED' : 'HIDDEN'}
                      </span>
                    </div>

                    {field.visibilityRule ? (
                      <div className="mt-2 flex flex-wrap items-center justify-between gap-2 rounded-[var(--radius-sm)] border border-line/70 bg-card/70 px-2 py-1.5 font-mono text-[10.5px]">
                        <span className="inline-flex items-center gap-1 text-signal">
                          <GitBranch className="h-3 w-3" aria-hidden="true" />
                          when: {field.visibilityRule.label}
                        </span>
                        <button
                          type="button"
                          aria-pressed={field.ruleEnabled}
                          onClick={() => handleToggleRule(field.id)}
                          className={cn(
                            'rounded-[var(--radius-sm)] border px-2 py-0.5 text-[10px] transition-colors',
                            field.ruleEnabled
                              ? 'border-signal/60 bg-signal/15 text-signal'
                              : 'border-line bg-background text-muted-foreground',
                          )}
                        >
                          Rule: {field.ruleEnabled ? 'ON' : 'OFF'}
                        </button>
                      </div>
                    ) : null}

                    {/* Block Action Row */}
                    <div className="mt-2.5 flex flex-wrap items-center gap-1.5 border-t border-line/60 pt-2">
                      <button
                        type="button"
                        disabled={index === 0}
                        onClick={() => handleMoveField(index, -1)}
                        aria-label={`Move ${field.label} up`}
                        className="hairline inline-flex items-center gap-1 rounded-[var(--radius-sm)] bg-card px-2 py-1 font-mono text-[10.5px] text-foreground transition-colors hover:border-signal disabled:cursor-not-allowed disabled:opacity-40"
                      >
                        <ArrowUp className="h-3 w-3" aria-hidden="true" />
                        Up
                      </button>
                      <button
                        type="button"
                        disabled={index === fields.length - 1}
                        onClick={() => handleMoveField(index, 1)}
                        aria-label={`Move ${field.label} down`}
                        className="hairline inline-flex items-center gap-1 rounded-[var(--radius-sm)] bg-card px-2 py-1 font-mono text-[10.5px] text-foreground transition-colors hover:border-signal disabled:cursor-not-allowed disabled:opacity-40"
                      >
                        <ArrowDown className="h-3 w-3" aria-hidden="true" />
                        Down
                      </button>
                      <button
                        type="button"
                        aria-pressed={field.visible}
                        onClick={() => handleToggleVisible(field.id)}
                        className="hairline inline-flex items-center gap-1 rounded-[var(--radius-sm)] bg-card px-2 py-1 font-mono text-[10.5px] text-muted-foreground transition-colors hover:border-trace hover:text-foreground"
                      >
                        {field.visible ? (
                          <Eye className="h-3 w-3 text-ok" aria-hidden="true" />
                        ) : (
                          <EyeOff
                            className="h-3 w-3 text-warn"
                            aria-hidden="true"
                          />
                        )}
                        {field.visible ? 'Visible' : 'Hidden'}
                      </button>
                    </div>
                  </li>
                );
              })}
            </ol>
          ) : (
            <div className="min-w-0 overflow-x-auto rounded-[var(--radius)] border border-line bg-background p-3">
              <pre className="font-mono text-[11px] leading-relaxed text-foreground/90">
                <code>{liveSchemaJson}</code>
              </pre>
            </div>
          )}
        </div>

        {/* Right Pane: Browser-Framed Live Mock App Viewport */}
        <div className="min-w-0 space-y-5 lg:col-span-7">
          <div className="hairline tick-corners min-w-0 overflow-hidden rounded-[var(--radius)] bg-card/95">
            {/* Browser Chrome */}
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line bg-muted/50 px-3 py-2.5">
              <div className="flex min-w-0 flex-1 items-center gap-2">
                <div
                  aria-hidden="true"
                  className="flex shrink-0 items-center gap-1.5"
                >
                  <span className="h-2.5 w-2.5 rounded-full bg-warn/70" />
                  <span className="h-2.5 w-2.5 rounded-full bg-signal/70" />
                  <span className="h-2.5 w-2.5 rounded-full bg-ok/70" />
                </div>
                <div className="flex min-w-0 flex-1 items-center gap-1.5 rounded-[var(--radius-sm)] border border-line bg-background px-2.5 py-1 font-mono text-[11px] text-muted-foreground">
                  <Globe
                    className="h-3 w-3 shrink-0 text-trace"
                    aria-hidden="true"
                  />
                  <span className="truncate">
                    https://app.enterprise-portal.internal{activePreset.routePath}
                  </span>
                </div>
              </div>

              <span className="rounded-[var(--radius-sm)] border border-ok/40 bg-ok/10 px-2 py-0.5 font-mono text-[10.5px] font-medium text-ok">
                MOUNTED: {mountedFields.length} / {fields.length}
              </span>
            </div>

            {/* Dynamically Rendered Form / CMS Surface */}
            <form onSubmit={handleSubmit} noValidate className="space-y-4 p-4 sm:p-5">
              <div className="flex flex-wrap items-start justify-between gap-2 border-b border-line pb-3">
                <div>
                  <span className="font-mono text-[10.5px] tracking-wider text-trace uppercase">
                    LIVE SCHEMA RUNTIME · {activePreset.code}
                  </span>
                  <h3 className="mt-0.5 font-display text-lg font-semibold text-foreground">
                    {activePreset.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={handleFillSample}
                  className="hairline inline-flex items-center gap-1.5 rounded-[var(--radius)] bg-background px-2.5 py-1.5 font-mono text-[11px] text-trace transition-colors hover:border-trace"
                >
                  <Sparkles className="h-3 w-3" aria-hidden="true" />
                  Fill Valid Sample
                </button>
              </div>

              {mountedFields.length === 0 ? (
                <p className="rounded-[var(--radius)] border border-dashed border-line bg-background/60 p-4 text-center font-mono text-xs text-muted-foreground">
                  All blocks are hidden in the Authoring Studio. Toggle any
                  block visible on the left to mount it here.
                </p>
              ) : (
                <div className="space-y-3.5">
                  {mountedFields.map((field) => {
                    const fieldError = errors[field.id];
                    const ruleMatched = Boolean(
                      field.ruleEnabled && field.visibilityRule,
                    );

                    if (field.type === 'banner') {
                      const toneBorder =
                        field.bannerTone === 'ok'
                          ? 'border-ok/50 bg-ok/5'
                          : field.bannerTone === 'trace'
                            ? 'border-trace/50 bg-trace/5'
                            : 'border-signal/50 bg-signal/5';
                      return (
                        <div
                          key={field.id}
                          className={cn(
                            'rounded-[var(--radius)] border p-3.5',
                            toneBorder,
                          )}
                        >
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <span className="font-mono text-[10px] font-medium tracking-wider text-signal uppercase">
                              {field.bannerTag ?? 'CMS BLOCK'}
                            </span>
                            {ruleMatched && field.visibilityRule ? (
                              <span className="rounded-[var(--radius-sm)] border border-signal/50 bg-background px-1.5 py-0.5 font-mono text-[10px] text-signal">
                                RULE MATCHED: {field.visibilityRule.label}
                              </span>
                            ) : null}
                          </div>
                          <h4 className="mt-1 font-display text-sm font-semibold text-foreground sm:text-base">
                            {field.label}
                          </h4>
                          {field.description ? (
                            <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                              {field.description}
                            </p>
                          ) : null}
                        </div>
                      );
                    }

                    return (
                      <div
                        key={field.id}
                        className={cn(
                          'rounded-[var(--radius)] border p-3.5',
                          fieldError
                            ? 'border-warn/70 bg-warn/5'
                            : ruleMatched
                              ? 'border-signal/50 bg-background/85'
                              : 'border-line bg-background/80',
                        )}
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <label
                            htmlFor={`field-${field.id}`}
                            className="font-display text-sm font-medium text-foreground"
                          >
                            {field.label}
                            {field.validation?.required ? (
                              <span className="ml-1 text-warn">*</span>
                            ) : null}
                          </label>
                          {ruleMatched && field.visibilityRule ? (
                            <span className="rounded-[var(--radius-sm)] border border-signal/50 bg-signal/10 px-2 py-0.5 font-mono text-[10px] font-medium text-signal">
                              RULE MATCHED: {field.visibilityRule.label}
                            </span>
                          ) : null}
                        </div>

                        {field.description ? (
                          <p className="mt-1 text-xs text-muted-foreground">
                            {field.description}
                          </p>
                        ) : null}

                        {/* Widget Implementations */}
                        {field.type === 'rating' ? (
                          <div
                            id={`field-${field.id}`}
                            role="group"
                            aria-label={field.label}
                            className="mt-2.5 flex max-w-full flex-wrap gap-2"
                          >
                            {[1, 2, 3, 4, 5].map((score) => {
                              const selected = Number(values[field.id]) === score;
                              return (
                                <button
                                  key={score}
                                  type="button"
                                  aria-pressed={selected}
                                  onClick={() =>
                                    handleValueChange(field.id, score)
                                  }
                                  className={cn(
                                    'inline-flex h-9 w-11 items-center justify-center rounded-[var(--radius)] border font-mono text-sm font-medium transition-colors',
                                    selected
                                      ? 'border-signal bg-signal text-signal-foreground'
                                      : 'border-line bg-card text-foreground hover:border-signal',
                                  )}
                                >
                                  {score}
                                </button>
                              );
                            })}
                          </div>
                        ) : field.type === 'radio' && field.options ? (
                          <div
                            id={`field-${field.id}`}
                            role="radiogroup"
                            aria-label={field.label}
                            className="mt-2.5 flex max-w-full flex-wrap gap-2"
                          >
                            {field.options.map((opt) => {
                              const selected = values[field.id] === opt.value;
                              return (
                                <button
                                  key={opt.value}
                                  type="button"
                                  role="radio"
                                  aria-checked={selected}
                                  onClick={() =>
                                    handleValueChange(field.id, opt.value)
                                  }
                                  className={cn(
                                    'rounded-[var(--radius)] border px-3 py-1.5 font-mono text-xs transition-colors',
                                    selected
                                      ? 'border-signal bg-signal/15 font-medium text-foreground'
                                      : 'border-line bg-card text-muted-foreground hover:border-signal/60 hover:text-foreground',
                                  )}
                                >
                                  {opt.label}
                                </button>
                              );
                            })}
                          </div>
                        ) : field.type === 'select' && field.options ? (
                          <select
                            id={`field-${field.id}`}
                            value={String(values[field.id] ?? '')}
                            onChange={(event) =>
                              handleValueChange(field.id, event.target.value)
                            }
                            className="mt-2 w-full rounded-[var(--radius-sm)] border border-line bg-card px-3 py-2 text-sm text-foreground"
                          >
                            {field.options.map((opt) => (
                              <option key={opt.value} value={opt.value}>
                                {opt.label}
                              </option>
                            ))}
                          </select>
                        ) : field.type === 'textarea' ? (
                          <textarea
                            id={`field-${field.id}`}
                            rows={2}
                            value={String(values[field.id] ?? '')}
                            placeholder={field.placeholder}
                            onChange={(event) =>
                              handleValueChange(field.id, event.target.value)
                            }
                            className="mt-2 w-full rounded-[var(--radius-sm)] border border-line bg-card px-3 py-2 text-sm text-foreground"
                          />
                        ) : field.type === 'checkbox' ? (
                          <div className="mt-2 flex items-center gap-2.5">
                            <input
                              id={`field-${field.id}`}
                              type="checkbox"
                              checked={Boolean(values[field.id])}
                              onChange={(event) =>
                                handleValueChange(
                                  field.id,
                                  event.target.checked,
                                )
                              }
                              className="h-4 w-4 accent-signal"
                            />
                            <span className="font-mono text-xs text-muted-foreground">
                              {values[field.id] ? 'Enabled (true)' : 'Unchecked (false)'}
                            </span>
                          </div>
                        ) : (
                          <input
                            id={`field-${field.id}`}
                            type={field.type === 'email' ? 'email' : 'text'}
                            value={String(values[field.id] ?? '')}
                            placeholder={field.placeholder}
                            onChange={(event) =>
                              handleValueChange(field.id, event.target.value)
                            }
                            className="mt-2 w-full rounded-[var(--radius-sm)] border border-line bg-card px-3 py-2 text-sm text-foreground"
                          />
                        )}

                        {fieldError ? (
                          <p
                            role="alert"
                            className="mt-1.5 font-mono text-[11px] text-warn"
                          >
                            {fieldError}
                          </p>
                        ) : null}
                      </div>
                    );
                  })}
                </div>
              )}

              {/* Submit + Export Action Bar */}
              <div className="flex flex-wrap items-center justify-between gap-2.5 border-t border-line pt-4">
                <button
                  type="submit"
                  className="inline-flex items-center gap-1.5 rounded-[var(--radius)] bg-signal px-4 py-2 font-mono text-xs font-medium text-signal-foreground transition-opacity hover:opacity-90"
                >
                  <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                  {activePreset.submitLabel}
                </button>

                <div className="flex max-w-full flex-wrap items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => void handleCopyExport('csv')}
                    className="hairline inline-flex items-center gap-1.5 rounded-[var(--radius)] bg-background px-2.5 py-1.5 font-mono text-[11px] text-foreground transition-colors hover:border-trace hover:text-trace"
                  >
                    {copiedFormat === 'csv' ? (
                      <Check className="h-3 w-3 text-ok" aria-hidden="true" />
                    ) : (
                      <FileSpreadsheet
                        className="h-3 w-3 text-trace"
                        aria-hidden="true"
                      />
                    )}
                    {copiedFormat === 'csv' ? 'Copied CSV' : 'Export CSV'}
                  </button>
                  <button
                    type="button"
                    onClick={() => void handleCopyExport('json')}
                    className="hairline inline-flex items-center gap-1.5 rounded-[var(--radius)] bg-background px-2.5 py-1.5 font-mono text-[11px] text-foreground transition-colors hover:border-trace hover:text-trace"
                  >
                    {copiedFormat === 'json' ? (
                      <Check className="h-3 w-3 text-ok" aria-hidden="true" />
                    ) : (
                      <FileJson
                        className="h-3 w-3 text-signal"
                        aria-hidden="true"
                      />
                    )}
                    {copiedFormat === 'json' ? 'Copied JSON' : 'Export JSON'}
                  </button>
                </div>
              </div>
            </form>
          </div>

          {/* Export Preview Drawer (CSV / JSON) */}
          {exportFormat ? (
            <div className="hairline tick-corners rounded-[var(--radius)] bg-card/90 p-4">
              <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2 border-b border-line pb-2 font-mono text-[11px] uppercase">
                <span className="text-trace">
                  EXPORT PREVIEW ({exportFormat.toUpperCase()} · STABLE FIELD
                  KEYS)
                </span>
                <button
                  type="button"
                  onClick={() => void handleCopyExport(exportFormat)}
                  className="inline-flex items-center gap-1 text-signal hover:underline"
                >
                  <Copy className="h-3 w-3" aria-hidden="true" />
                  Copy {exportFormat.toUpperCase()}
                </button>
              </div>
              <div className="min-w-0 overflow-x-auto rounded-[var(--radius-sm)] border border-line bg-background p-3">
                <pre className="font-mono text-[11px] leading-relaxed text-foreground/90">
                  <code>{exportPreviewText}</code>
                </pre>
              </div>
            </div>
          ) : null}

          {/* Live Submissions Feed */}
          <div className="hairline tick-corners rounded-[var(--radius)] bg-card/90 p-4">
            <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2 border-b border-line pb-2 font-mono text-[11px] text-muted-foreground uppercase">
              <span>LIVE SUBMISSIONS FEED ({submissions.length})</span>
              <span className="text-ok">KEYED BY FIELD.KEY</span>
            </div>

            {submissions.length === 0 ? (
              <p className="rounded-[var(--radius)] border border-dashed border-line bg-background/60 p-3.5 font-mono text-xs text-muted-foreground">
                Submit the form above (or click{' '}
                <strong className="text-foreground">Fill Valid Sample</strong>)
                to verify active-branch validation and inspect normalized
                submissions keyed by immutable field keys.
              </p>
            ) : (
              <ol className="space-y-2.5">
                {submissions.map((item) => (
                  <li
                    key={item.id}
                    className="rounded-[var(--radius)] border border-line bg-background/80 p-3"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px]">
                      <span className="font-medium text-ok">
                        {item.timestampLabel} · {item.presetLabel}
                      </span>
                      <span className="text-muted-foreground">
                        {Object.keys(item.payload).length} keys persisted
                      </span>
                    </div>
                    <div className="mt-2 min-w-0 overflow-x-auto">
                      <pre className="font-mono text-[10.5px] leading-relaxed text-muted-foreground">
                        <code>{JSON.stringify(item.payload, null, 2)}</code>
                      </pre>
                    </div>
                  </li>
                ))}
              </ol>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
