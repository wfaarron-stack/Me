import { useRef, useState } from 'react';
import type { FormEvent } from 'react';
import { AlertCircle, Check, CheckCircle2, Copy } from 'lucide-react';
import { BUDGET_OPTIONS, STUDIO_EMAIL } from '../data/studioData';
import type {
  AppliedScopeEstimate,
  Discipline,
  InquiryDraft,
  InquiryErrors,
} from '../types/portfolio';
import { ScopeCalculator } from './ScopeCalculator';

interface ContactSectionProps {
  draft: InquiryDraft;
  onDraftChange: (next: InquiryDraft) => void;
  onResetDraft: () => void;
  onNotify: (message: string) => void;
  nameInputRef: React.RefObject<HTMLInputElement | null>;
}

const DISCIPLINE_OPTIONS: (Discipline | 'Multidisciplinary')[] = [
  'Multidisciplinary',
  'Identity',
  'Digital',
  'Photography',
  'Spatial',
];

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function ContactSection({
  draft,
  onDraftChange,
  onResetDraft,
  onNotify,
  nameInputRef,
}: ContactSectionProps) {
  const [errors, setErrors] = useState<InquiryErrors>({});
  const [copied, setCopied] = useState(false);
  const [submittedReceipt, setSubmittedReceipt] = useState<{
    name: string;
    email: string;
    discipline: string;
    budget: string;
  } | null>(null);
  const copyTimerRef = useRef<number | null>(null);
  const formWrapperRef = useRef<HTMLDivElement | null>(null);

  const handleApplyEstimate = (estimate: AppliedScopeEstimate) => {
    setSubmittedReceipt(null);
    setErrors((prev) => ({ ...prev, message: undefined }));

    const trimmedExisting = draft.message.trim();
    const nextMessage =
      trimmedExisting && !trimmedExisting.startsWith('Scope estimate:')
        ? `${estimate.summaryText}${trimmedExisting}`
        : estimate.summaryText;

    onDraftChange({
      ...draft,
      discipline: estimate.discipline,
      budget: estimate.budget,
      message: nextMessage,
    });
    onNotify('Estimate applied to inquiry form');

    formWrapperRef.current?.scrollIntoView({
      behavior: 'smooth',
      block: 'center',
    });
    if (!draft.name.trim()) {
      window.setTimeout(() => {
        nameInputRef.current?.focus({ preventScroll: true });
      }, 380);
    }
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(STUDIO_EMAIL);
    } catch {
      // Fallback for restricted iframe clipboard contexts
      const tempInput = document.createElement('input');
      tempInput.value = STUDIO_EMAIL;
      document.body.appendChild(tempInput);
      tempInput.select();
      document.execCommand('copy');
      document.body.removeChild(tempInput);
    }
    setCopied(true);
    onNotify(`Copied ${STUDIO_EMAIL}`);
    if (copyTimerRef.current) window.clearTimeout(copyTimerRef.current);
    copyTimerRef.current = window.setTimeout(() => setCopied(false), 2200);
  };

  const updateField = <K extends keyof InquiryDraft>(
    field: K,
    value: InquiryDraft[K]
  ) => {
    onDraftChange({ ...draft, [field]: value });
    const errorKey: keyof InquiryErrors | null =
      field === 'name' || field === 'email' || field === 'message'
        ? field
        : null;
    if (errorKey && errors[errorKey]) {
      setErrors((prev) => ({ ...prev, [errorKey]: undefined }));
    }
  };

  const validate = (): InquiryErrors => {
    const nextErrors: InquiryErrors = {};
    if (!draft.name.trim()) {
      nextErrors.name = 'Please enter your name.';
    }
    if (!draft.email.trim()) {
      nextErrors.email = 'Please enter your email address.';
    } else if (!EMAIL_REGEX.test(draft.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (draft.message.trim().length < 15) {
      nextErrors.message =
        'Please share a short project overview (at least 15 characters).';
    }
    return nextErrors;
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setSubmittedReceipt({
      name: draft.name.trim(),
      email: draft.email.trim(),
      discipline: draft.discipline,
      budget: draft.budget,
    });
    onResetDraft();
    onNotify('Project inquiry received');
  };

  const handleSendAnother = () => {
    setSubmittedReceipt(null);
    setErrors({});
  };

  return (
    <section
      id="contact"
      className="border-t border-[#e5e7eb] bg-[#f6f7f9] py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <div className="mb-10 max-w-[60ch]">
          <h2 className="font-display text-3xl font-semibold tracking-tight text-[#111827] sm:text-4xl">
            Start a conversation
          </h2>
          <p className="mt-3 text-[15px] leading-relaxed text-[#4b5563]">
            Estimate a ballpark budget and timeline below, or write to us
            directly—we reply to every project note within two business days.
          </p>
        </div>

        <ScopeCalculator onApplyEstimate={handleApplyEstimate} />

        <div
          ref={formWrapperRef}
          className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16"
        >
          {/* Left studio contact column */}
          <div className="lg:col-span-5">
            <h3 className="font-display text-xl font-semibold tracking-tight text-[#111827] sm:text-2xl">
              Direct inquiry
            </h3>
            <p className="mt-2.5 max-w-[42ch] text-[15px] leading-relaxed text-[#4b5563]">
              Share your goals, launch window, and any reference context you
              have ready.
            </p>

            <div className="mt-10 space-y-6 border-t border-[#d1d5db] pt-8 text-sm">
              <div>
                <p className="text-xs font-medium text-[#525866]">
                  Direct Email
                </p>
                <div className="mt-1.5 flex flex-wrap items-center gap-3">
                  <a
                    href={`mailto:${STUDIO_EMAIL}`}
                    className="font-display text-lg font-semibold text-[#111827] transition-colors hover:text-[#2563eb]"
                  >
                    {STUDIO_EMAIL}
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex min-h-8 items-center gap-1.5 rounded-md border border-[#d1d5db] bg-white px-2.5 py-1 text-xs font-medium text-[#111827] transition-colors hover:bg-[#eff1f5] whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-[#2563eb]" aria-hidden="true" />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5 text-[#525866]" aria-hidden="true" />
                        Copy
                      </>
                    )}
                  </button>
                </div>
              </div>

              <div>
                <p className="text-xs font-medium text-[#525866]">Studio</p>
                <p className="mt-1 text-[#111827]">
                  Limmatquai 82, 8001 Zurich
                  <span className="mx-2 text-[#9ca3af]" aria-hidden="true">
                    ·
                  </span>
                  CET
                </p>
              </div>

              <div>
                <p className="text-xs font-medium text-[#525866]">
                  Commission Schedule
                </p>
                <p className="mt-1 text-[#111827] tabular-nums">
                  Booking Q1 2027 — 2 slots open
                </p>
              </div>
            </div>
          </div>

          {/* Right validated inquiry form */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-[#e5e7eb] bg-white p-6 sm:p-8">
              {submittedReceipt ? (
                <div className="animate-fade-in-up py-6">
                  <div className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#eff6ff] text-[#2563eb]">
                    <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <h3 className="mt-5 font-display text-2xl font-semibold tracking-tight text-[#111827]">
                    Thank you, {submittedReceipt.name}.
                  </h3>
                  <p className="mt-2.5 max-w-[52ch] text-[15px] leading-relaxed text-[#4b5563]">
                    Your inquiry regarding{' '}
                    <span className="font-medium text-[#111827]">
                      {submittedReceipt.discipline}
                    </span>{' '}
                    ({submittedReceipt.budget}) has been recorded locally for
                    demonstration. In a live studio setup, our partners reply to{' '}
                    <span className="font-medium text-[#111827]">
                      {submittedReceipt.email}
                    </span>{' '}
                    within two business days.
                  </p>
                  <button
                    type="button"
                    onClick={handleSendAnother}
                    className="mt-7 inline-flex min-h-10 items-center justify-center rounded-lg border border-[#d1d5db] bg-white px-4 py-2 text-sm font-medium text-[#111827] transition-colors hover:bg-[#f6f7f9] cursor-pointer"
                  >
                    Send Another Inquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="inquiry-name"
                        className="block text-sm font-medium text-[#111827]"
                      >
                        Name
                      </label>
                      <input
                        ref={nameInputRef}
                        id="inquiry-name"
                        type="text"
                        autoComplete="name"
                        value={draft.name}
                        onChange={(e) => updateField('name', e.target.value)}
                        aria-invalid={Boolean(errors.name)}
                        aria-describedby={
                          errors.name ? 'inquiry-name-error' : undefined
                        }
                        placeholder="Clara Weber"
                        className={`mt-1.5 block w-full rounded-lg border bg-white px-3.5 py-2.5 text-sm text-[#111827] placeholder:text-[#9ca3af] transition-colors focus:border-[#2563eb] focus:outline-none ${
                          errors.name ? 'border-[#dc2626]' : 'border-[#d1d5db]'
                        }`}
                      />
                      {errors.name && (
                        <p
                          id="inquiry-name-error"
                          className="mt-1.5 flex items-center gap-1.5 text-xs text-[#b91c1c]"
                        >
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.name}</span>
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="inquiry-email"
                        className="block text-sm font-medium text-[#111827]"
                      >
                        Email
                      </label>
                      <input
                        id="inquiry-email"
                        type="email"
                        autoComplete="email"
                        value={draft.email}
                        onChange={(e) => updateField('email', e.target.value)}
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={
                          errors.email ? 'inquiry-email-error' : undefined
                        }
                        placeholder="clara@company.com"
                        className={`mt-1.5 block w-full rounded-lg border bg-white px-3.5 py-2.5 text-sm text-[#111827] placeholder:text-[#9ca3af] transition-colors focus:border-[#2563eb] focus:outline-none ${
                          errors.email ? 'border-[#dc2626]' : 'border-[#d1d5db]'
                        }`}
                      />
                      {errors.email && (
                        <p
                          id="inquiry-email-error"
                          className="mt-1.5 flex items-center gap-1.5 text-xs text-[#b91c1c]"
                        >
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.email}</span>
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="inquiry-discipline"
                        className="block text-sm font-medium text-[#111827]"
                      >
                        Discipline
                      </label>
                      <select
                        id="inquiry-discipline"
                        value={draft.discipline}
                        onChange={(e) =>
                          updateField(
                            'discipline',
                            e.target.value as Discipline | 'Multidisciplinary'
                          )
                        }
                        className="mt-1.5 block w-full rounded-lg border border-[#d1d5db] bg-white px-3.5 py-2.5 text-sm text-[#111827] transition-colors focus:border-[#2563eb] focus:outline-none"
                      >
                        {DISCIPLINE_OPTIONS.map((option) => (
                          <option key={option} value={option}>
                            {option}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="inquiry-budget"
                        className="block text-sm font-medium text-[#111827]"
                      >
                        Estimated Budget
                      </label>
                      <select
                        id="inquiry-budget"
                        value={draft.budget}
                        onChange={(e) => updateField('budget', e.target.value)}
                        className="mt-1.5 block w-full rounded-lg border border-[#d1d5db] bg-white px-3.5 py-2.5 text-sm text-[#111827] transition-colors focus:border-[#2563eb] focus:outline-none"
                      >
                        {BUDGET_OPTIONS.map((option) => (
                          <option key={option} value={option}>
                            {option}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="inquiry-message"
                      className="block text-sm font-medium text-[#111827]"
                    >
                      Project Overview
                    </label>
                    <textarea
                      id="inquiry-message"
                      rows={4}
                      value={draft.message}
                      onChange={(e) => updateField('message', e.target.value)}
                      aria-invalid={Boolean(errors.message)}
                      aria-describedby={
                        errors.message ? 'inquiry-message-error' : undefined
                      }
                      placeholder="Tell us about your project, desired launch window, and what success looks like."
                      className={`mt-1.5 block w-full resize-y rounded-lg border bg-white px-3.5 py-2.5 text-sm leading-relaxed text-[#111827] placeholder:text-[#9ca3af] transition-colors focus:border-[#2563eb] focus:outline-none ${
                        errors.message ? 'border-[#dc2626]' : 'border-[#d1d5db]'
                      }`}
                    />
                    {errors.message && (
                      <p
                        id="inquiry-message-error"
                        className="mt-1.5 flex items-center gap-1.5 text-xs text-[#b91c1c]"
                      >
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.message}</span>
                      </p>
                    )}
                  </div>

                  <div className="flex flex-col items-start justify-between gap-4 pt-2 sm:flex-row sm:items-center">
                    <p className="text-xs text-[#525866]">
                      Drafts save automatically in your browser.
                    </p>
                    <button
                      type="submit"
                      className="inline-flex min-h-11 w-full items-center justify-center rounded-lg bg-[#2563eb] px-6 py-2.5 text-sm font-medium text-white transition-colors duration-150 hover:bg-[#1d4ed8] sm:w-auto whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      Send Project Inquiry
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
