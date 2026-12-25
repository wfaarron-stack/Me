import { useMemo, useState } from 'react';
import { ArrowDownRight, Check, RotateCcw } from 'lucide-react';
import {
  BUDGET_OPTIONS,
  SCOPE_ADDONS,
  SCOPE_DISCIPLINES,
  SCOPE_SCALES,
} from '../data/studioData';
import type {
  AppliedScopeEstimate,
  Discipline,
  ProjectPaceId,
  ProjectScaleId,
} from '../types/portfolio';

interface ScopeCalculatorProps {
  onApplyEstimate: (estimate: AppliedScopeEstimate) => void;
}

const formatCurrency = (amount: number): string =>
  new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(Math.round(amount / 500) * 500);

const mapBudgetTier = (midpoint: number): string => {
  if (midpoint < 30000) return BUDGET_OPTIONS[0];
  if (midpoint < 60000) return BUDGET_OPTIONS[1];
  if (midpoint < 100000) return BUDGET_OPTIONS[2];
  return BUDGET_OPTIONS[3];
};

export function ScopeCalculator({ onApplyEstimate }: ScopeCalculatorProps) {
  const [selectedDisciplines, setSelectedDisciplines] = useState<Discipline[]>([
    'Identity',
    'Digital',
  ]);
  const [scaleId, setScaleId] = useState<ProjectScaleId>('standard');
  const [paceId, setPaceId] = useState<ProjectPaceId>('standard');
  const [selectedAddons, setSelectedAddons] = useState<string[]>([]);

  const toggleDiscipline = (id: Discipline) => {
    setSelectedDisciplines((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const toggleAddon = (id: string) => {
    setSelectedAddons((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleReset = () => {
    setSelectedDisciplines(['Identity', 'Digital']);
    setScaleId('standard');
    setPaceId('standard');
    setSelectedAddons([]);
  };

  const estimate = useMemo(() => {
    const activeScale =
      SCOPE_SCALES.find((scale) => scale.id === scaleId) ?? SCOPE_SCALES[1];

    const disciplineItems = SCOPE_DISCIPLINES.filter((item) =>
      selectedDisciplines.includes(item.id)
    ).map((item) => ({
      ...item,
      scaledCost: item.baseCost * activeScale.costMultiplier,
    }));

    const addonItems = SCOPE_ADDONS.filter((addon) =>
      selectedAddons.includes(addon.id)
    );

    const rawDisciplineCost = disciplineItems.reduce(
      (sum, item) => sum + item.scaledCost,
      0
    );

    // Multi-discipline pairing savings reflect shared discovery and creative direction
    const bundleDiscount =
      disciplineItems.length >= 3
        ? Math.round((rawDisciplineCost * 0.1) / 500) * 500
        : disciplineItems.length === 2
        ? Math.round((rawDisciplineCost * 0.06) / 500) * 500
        : 0;

    const addonsCost = addonItems.reduce((sum, addon) => sum + addon.cost, 0);
    const subtotalBeforePace = rawDisciplineCost - bundleDiscount + addonsCost;

    const rushPremium =
      paceId === 'accelerated' && subtotalBeforePace > 0
        ? Math.round((subtotalBeforePace * 0.25) / 500) * 500
        : 0;

    const totalMid = subtotalBeforePace + rushPremium;
    const lowCost = totalMid > 0 ? totalMid * 0.9 : 0;
    const highCost = totalMid > 0 ? totalMid * 1.15 : 0;

    // Parallelize secondary disciplines slightly so multi-track projects stay realistic
    const sortedWeeks = disciplineItems
      .map((item) => item.baseWeeks)
      .sort((a, b) => b - a);
    const primaryWeeks = sortedWeeks[0] ?? 0;
    const overlappingWeeks = sortedWeeks
      .slice(1)
      .reduce((sum, w) => sum + w * 0.45, 0);
    const addonWeeks = addonItems.reduce((sum, a) => sum + a.weeks, 0) * 0.5;

    let minWeeks = Math.max(
      2,
      Math.round(
        (primaryWeeks + overlappingWeeks) * activeScale.timeMultiplier +
          addonWeeks
      )
    );
    if (disciplineItems.length === 0) {
      minWeeks = 0;
    } else if (paceId === 'accelerated') {
      minWeeks = Math.max(2, Math.round(minWeeks * 0.72));
    }
    const maxWeeks = minWeeks > 0 ? minWeeks + Math.max(2, Math.round(minWeeks * 0.22)) : 0;

    const phases =
      minWeeks > 0
        ? [
            { label: 'Discovery', weeks: Math.max(1, Math.round(minWeeks * 0.2)) },
            { label: 'Direction', weeks: Math.max(1, Math.round(minWeeks * 0.3)) },
            { label: 'Craft & Build', weeks: Math.max(1, Math.round(minWeeks * 0.35)) },
            {
              label: 'Launch',
              weeks: Math.max(
                1,
                minWeeks -
                  Math.max(1, Math.round(minWeeks * 0.2)) -
                  Math.max(1, Math.round(minWeeks * 0.3)) -
                  Math.max(1, Math.round(minWeeks * 0.35))
              ),
            },
          ]
        : [];
    const totalPhaseWeeks = phases.reduce((sum, p) => sum + p.weeks, 0);

    return {
      activeScale,
      disciplineItems,
      addonItems,
      bundleDiscount,
      rushPremium,
      totalMid,
      lowCost,
      highCost,
      minWeeks,
      maxWeeks,
      phases,
      totalPhaseWeeks,
    };
  }, [selectedDisciplines, scaleId, paceId, selectedAddons]);

  const handleApply = () => {
    if (estimate.disciplineItems.length === 0) return;

    const mappedDiscipline: Discipline | 'Multidisciplinary' =
      estimate.disciplineItems.length === 1
        ? estimate.disciplineItems[0].id
        : 'Multidisciplinary';

    const addonLine =
      estimate.addonItems.length > 0
        ? ` Add-ons: ${estimate.addonItems.map((a) => a.label).join(', ')}.`
        : '';

    const summaryText = `Scope estimate: ${estimate.disciplineItems
      .map((d) => d.label)
      .join(' + ')} (${estimate.activeScale.label} scale, ${
      paceId === 'accelerated' ? 'accelerated' : 'standard'
    } schedule). Estimated window: ${estimate.minWeeks}–${
      estimate.maxWeeks
    } weeks, ${formatCurrency(estimate.lowCost)}–${formatCurrency(
      estimate.highCost
    )}.${addonLine}\n\nGoal & desired launch window: `;

    onApplyEstimate({
      discipline: mappedDiscipline,
      budget: mapBudgetTier(estimate.totalMid),
      summaryText,
    });
  };

  return (
    <div
      aria-label="Project scope and timeline calculator"
      className="mb-14 rounded-2xl border border-[#e5e7eb] bg-white p-6 sm:p-8"
    >
      {/* Calculator Header */}
      <div className="flex flex-col justify-between gap-4 border-b border-[#e5e7eb] pb-6 sm:flex-row sm:items-end">
        <div>
          <h3 className="font-display text-xl font-semibold tracking-tight text-[#111827] sm:text-2xl">
            Scope &amp; Timeline Estimator
          </h3>
          <p className="mt-1.5 max-w-[60ch] text-sm leading-relaxed text-[#525866]">
            Select disciplines, project scale, and pacing to preview an indicative
            investment range and delivery schedule before reaching out.
          </p>
        </div>

        <button
          type="button"
          onClick={handleReset}
          className="inline-flex min-h-9 items-center gap-1.5 self-start text-xs font-medium text-[#525866] transition-colors hover:text-[#111827] whitespace-nowrap shrink-0 cursor-pointer sm:self-auto"
        >
          <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
          Reset defaults
        </button>
      </div>

      {/* Main 2-Column Interactive Layout */}
      <div className="mt-7 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
        {/* Left Controls */}
        <div className="space-y-7 lg:col-span-7">
          {/* Step 1: Disciplines */}
          <div>
            <div className="flex items-baseline justify-between gap-2">
              <p className="text-sm font-medium text-[#111827]">
                01. Disciplines
              </p>
              <span className="text-xs text-[#525866] tabular-nums">
                {selectedDisciplines.length} selected
              </span>
            </div>

            <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              {SCOPE_DISCIPLINES.map((item) => {
                const isSelected = selectedDisciplines.includes(item.id);
                return (
                  <button
                    key={item.id}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => toggleDiscipline(item.id)}
                    className={`flex items-start justify-between gap-3 rounded-xl border p-4 text-left transition-colors duration-150 cursor-pointer ${
                      isSelected
                        ? 'border-[#2563eb] bg-[#eff6ff]/60'
                        : 'border-[#e5e7eb] bg-white hover:border-[#cbd5e1] hover:bg-[#f6f7f9]/60'
                    }`}
                  >
                    <div className="min-w-0">
                      <p className="font-display text-sm font-semibold text-[#111827]">
                        {item.label}
                      </p>
                      <p className="mt-0.5 text-xs leading-snug text-[#525866]">
                        {item.description}
                      </p>
                      <p className="mt-2 text-xs font-medium text-[#374151] tabular-nums">
                        From {formatCurrency(item.baseCost)}
                        <span className="mx-1.5 text-[#cbd5e1]" aria-hidden="true">
                          ·
                        </span>
                        {item.baseWeeks} wks
                      </p>
                    </div>

                    <span
                      aria-hidden="true"
                      className={`mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded border transition-colors ${
                        isSelected
                          ? 'border-[#2563eb] bg-[#2563eb] text-white'
                          : 'border-[#d1d5db] bg-white'
                      }`}
                    >
                      {isSelected && <Check className="h-3.5 w-3.5" />}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Step 2: Scale & Schedule */}
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
            <div>
              <p className="text-sm font-medium text-[#111827]">02. Scope Scale</p>
              <div
                role="radiogroup"
                aria-label="Project scale"
                className="mt-2.5 flex rounded-lg bg-[#f6f7f9] p-1"
              >
                {SCOPE_SCALES.map((scale) => {
                  const isActive = scaleId === scale.id;
                  return (
                    <button
                      key={scale.id}
                      type="button"
                      role="radio"
                      aria-checked={isActive}
                      onClick={() => setScaleId(scale.id)}
                      className={`min-h-9 flex-1 rounded-md px-3 py-1.5 text-xs font-medium transition-colors duration-150 whitespace-nowrap cursor-pointer ${
                        isActive
                          ? 'bg-white text-[#111827] shadow-[0_1px_2px_rgba(17,24,39,0.06)]'
                          : 'text-[#525866] hover:text-[#111827]'
                      }`}
                    >
                      {scale.label}
                    </button>
                  );
                })}
              </div>
              <p className="mt-2 text-xs text-[#525866]">
                {estimate.activeScale.detail}
              </p>
            </div>

            <div>
              <p className="text-sm font-medium text-[#111827]">03. Schedule</p>
              <div
                role="radiogroup"
                aria-label="Project schedule pace"
                className="mt-2.5 flex rounded-lg bg-[#f6f7f9] p-1"
              >
                {(
                  [
                    { id: 'standard', label: 'Standard' },
                    { id: 'accelerated', label: 'Accelerated' },
                  ] as const
                ).map((option) => {
                  const isActive = paceId === option.id;
                  return (
                    <button
                      key={option.id}
                      type="button"
                      role="radio"
                      aria-checked={isActive}
                      onClick={() => setPaceId(option.id)}
                      className={`min-h-9 flex-1 rounded-md px-3 py-1.5 text-xs font-medium transition-colors duration-150 whitespace-nowrap cursor-pointer ${
                        isActive
                          ? 'bg-white text-[#111827] shadow-[0_1px_2px_rgba(17,24,39,0.06)]'
                          : 'text-[#525866] hover:text-[#111827]'
                      }`}
                    >
                      {option.label}
                    </button>
                  );
                })}
              </div>
              <p className="mt-2 text-xs text-[#525866]">
                {paceId === 'accelerated'
                  ? 'Compressed sprint calendar (+25% rush fee)'
                  : 'Measured partner-led review cadence'}
              </p>
            </div>
          </div>

          {/* Step 3: Optional Add-Ons */}
          <div>
            <p className="text-sm font-medium text-[#111827]">
              04. Optional Add-Ons
            </p>
            <div className="mt-2.5 divide-y divide-[#e5e7eb] border-y border-[#e5e7eb]">
              {SCOPE_ADDONS.map((addon) => {
                const checked = selectedAddons.includes(addon.id);
                return (
                  <label
                    key={addon.id}
                    className="flex cursor-pointer items-center justify-between gap-4 py-3 text-sm transition-colors hover:text-[#2563eb]"
                  >
                    <span className="flex items-start gap-3">
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={() => toggleAddon(addon.id)}
                        className="mt-0.5 h-4 w-4 rounded border-[#d1d5db] accent-[#2563eb]"
                      />
                      <span>
                        <span className="block font-medium text-[#111827]">
                          {addon.label}
                        </span>
                        <span className="block text-xs text-[#525866]">
                          {addon.detail}
                        </span>
                      </span>
                    </span>
                    <span className="shrink-0 text-right text-xs font-medium text-[#374151] tabular-nums">
                      +{formatCurrency(addon.cost)}
                      <span className="block font-normal text-[#525866]">
                        +{addon.weeks} wk{addon.weeks > 1 ? 's' : ''}
                      </span>
                    </span>
                  </label>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right Live Estimate Summary Panel */}
        <div className="flex flex-col justify-between rounded-xl bg-[#f6f7f9] p-6 lg:col-span-5">
          {estimate.disciplineItems.length === 0 ? (
            <div className="my-auto py-10 text-center">
              <p className="font-display text-base font-semibold text-[#111827]">
                Select at least one discipline
              </p>
              <p className="mt-1.5 text-sm text-[#525866]">
                Choose one or more tracks on the left to calculate an indicative
                budget range and delivery schedule.
              </p>
            </div>
          ) : (
            <>
              <div>
                <p className="text-xs font-medium text-[#525866]">
                  Estimated Investment
                </p>
                <p className="mt-1.5 font-display text-3xl font-semibold tracking-tight text-[#111827] tabular-nums sm:text-[34px]">
                  {formatCurrency(estimate.lowCost)} –{' '}
                  {formatCurrency(estimate.highCost)}
                </p>

                <div className="mt-4 flex flex-wrap items-baseline justify-between gap-2 border-t border-[#e5e7eb] pt-4 text-sm">
                  <span className="text-[#525866]">Estimated Timeline</span>
                  <span className="font-display text-lg font-semibold text-[#111827] tabular-nums">
                    {estimate.minWeeks}–{estimate.maxWeeks} weeks
                  </span>
                </div>

                {/* Proportional Phase Bar */}
                <div className="mt-4" aria-label="Estimated phase breakdown">
                  <div className="flex h-2 w-full overflow-hidden rounded-full bg-[#e5e7eb]">
                    {estimate.phases.map((phase, idx) => {
                      const widthPct =
                        estimate.totalPhaseWeeks > 0
                          ? (phase.weeks / estimate.totalPhaseWeeks) * 100
                          : 25;
                      const bgClasses = [
                        'bg-[#94a3b8]',
                        'bg-[#374151]',
                        'bg-[#2563eb]',
                        'bg-[#111827]',
                      ];
                      return (
                        <div
                          key={phase.label}
                          style={{ width: `${widthPct}%` }}
                          className={`${bgClasses[idx % bgClasses.length]} transition-all duration-200`}
                          title={`${phase.label}: ~${phase.weeks} wk${phase.weeks > 1 ? 's' : ''}`}
                        />
                      );
                    })}
                  </div>
                  <div className="mt-2.5 grid grid-cols-2 gap-x-4 gap-y-1 text-xs text-[#525866] sm:grid-cols-4">
                    {estimate.phases.map((phase) => (
                      <span key={phase.label} className="truncate tabular-nums">
                        <span className="text-[#111827] font-medium">
                          {phase.weeks}w
                        </span>{' '}
                        {phase.label}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Itemized Cost Breakdown */}
                <dl className="mt-6 divide-y divide-[#e5e7eb] border-y border-[#e5e7eb] text-xs">
                  {estimate.disciplineItems.map((item) => (
                    <div
                      key={item.id}
                      className="flex items-center justify-between gap-3 py-2.5"
                    >
                      <dt className="text-[#4b5563]">
                        {item.label}
                        {scaleId !== 'standard' && (
                          <span className="ml-1 text-[#6b7280]">
                            ({estimate.activeScale.label})
                          </span>
                        )}
                      </dt>
                      <dd className="font-medium text-[#111827] tabular-nums">
                        {formatCurrency(item.scaledCost)}
                      </dd>
                    </div>
                  ))}

                  {estimate.addonItems.map((addon) => (
                    <div
                      key={addon.id}
                      className="flex items-center justify-between gap-3 py-2.5"
                    >
                      <dt className="text-[#4b5563]">{addon.label}</dt>
                      <dd className="font-medium text-[#111827] tabular-nums">
                        +{formatCurrency(addon.cost)}
                      </dd>
                    </div>
                  ))}

                  {estimate.bundleDiscount > 0 && (
                    <div className="flex items-center justify-between gap-3 py-2.5">
                      <dt className="text-[#4b5563]">
                        Combined discovery savings
                      </dt>
                      <dd className="font-medium text-[#2563eb] tabular-nums">
                        −{formatCurrency(estimate.bundleDiscount)}
                      </dd>
                    </div>
                  )}

                  {estimate.rushPremium > 0 && (
                    <div className="flex items-center justify-between gap-3 py-2.5">
                      <dt className="text-[#4b5563]">
                        Accelerated schedule (+25%)
                      </dt>
                      <dd className="font-medium text-[#111827] tabular-nums">
                        +{formatCurrency(estimate.rushPremium)}
                      </dd>
                    </div>
                  )}
                </dl>
              </div>

              <div className="mt-6">
                <button
                  type="button"
                  onClick={handleApply}
                  className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-lg bg-[#111827] px-5 py-2.5 text-sm font-medium text-white transition-colors duration-150 hover:bg-[#1f2937] cursor-pointer"
                >
                  Apply Estimate to Inquiry
                  <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
                </button>
                <p className="mt-2.5 text-center text-[11px] leading-snug text-[#525866]">
                  Indicative planning estimate only; final quotes follow a
                  discovery call.
                </p>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
