import { useEffect, useState } from 'react';
import { AlertCircle, ArrowRight, CheckCircle2, Mail } from 'lucide-react';
import { BRAND_INFO, normalizePath } from '../config/navigation';

interface AuditFormSectionProps {
  currentPath: string;
}

declare global {
  interface Window {
    gtag?: (
      command: string,
      action: string,
      params?: Record<string, unknown>
    ) => void;
  }
}

const PRIORITY_OPTIONS = [
  'Website Redesign & Speed',
  'Google SEO & Organic Leads',
  'AI & n8n Workflow Automation',
  'SaaS MVP Prototype',
] as const;

const MARKET_OPTIONS = [
  { value: 'Ireland', label: 'Ireland' },
  { value: 'Netherlands', label: 'Netherlands' },
  { value: 'Estonia', label: 'Estonia' },
  { value: 'Nordics (NO/DK/SE)', label: 'Nordics (Norway / Denmark / Sweden)' },
  { value: 'Switzerland / DACH', label: 'Switzerland / DACH' },
  { value: 'UK / Global', label: 'UK / Other International' },
] as const;

type GrowthPriority = (typeof PRIORITY_OPTIONS)[number];
type TargetMarket = (typeof MARKET_OPTIONS)[number]['value'];

function inferDefaultPriority(pathname: string): GrowthPriority {
  const normalized = normalizePath(pathname);
  if (normalized === '/ai-automation/') return 'AI & n8n Workflow Automation';
  if (normalized === '/seo-services/') return 'Google SEO & Organic Leads';
  if (normalized === '/saas-mvp-development/' || normalized === '/estonia/') {
    return 'SaaS MVP Prototype';
  }
  return 'Website Redesign & Speed';
}

function inferDefaultMarket(pathname: string): TargetMarket {
  const normalized = normalizePath(pathname);
  if (normalized === '/netherlands/') return 'Netherlands';
  if (normalized === '/estonia/') return 'Estonia';
  return 'Ireland';
}

function normalizeWebsiteUrl(raw: string): string {
  let trimmed = raw.trim();
  if (!trimmed) return '';
  if (!/^https?:\/\//i.test(trimmed)) {
    trimmed = `https://${trimmed}`;
  }
  try {
    const parsed = new URL(trimmed);
    return parsed.hostname.includes('.') ? parsed.href : '';
  } catch {
    return '';
  }
}

const FIVE_POINT_CHECKS = [
  'Core Web Vitals, mobile responsiveness & load speed bottlenecks',
  'On-page SEO hierarchy, crawlability & JSON-LD schema gaps',
  'Conversion friction, CTA placement & lead form leaks',
  'Manual workflow & CRM automation opportunities (n8n / AI)',
  'Fixed-price sprint recommendation & 4–12 day delivery plan',
];

export function AuditFormSection({ currentPath }: AuditFormSectionProps) {
  const [websiteUrl, setWebsiteUrl] = useState('');
  const [workEmail, setWorkEmail] = useState('');
  const [primaryGoal, setPrimaryGoal] = useState<GrowthPriority>(() =>
    inferDefaultPriority(currentPath)
  );
  const [targetMarket, setTargetMarket] = useState<TargetMarket>(() =>
    inferDefaultMarket(currentPath)
  );
  const [honeypot, setHoneypot] = useState('');
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState<{
    cleanUrl: string;
    email: string;
    goal: GrowthPriority;
    market: TargetMarket;
    referenceId: string;
  } | null>(null);

  useEffect(() => {
    setPrimaryGoal(inferDefaultPriority(currentPath));
    setTargetMarket(inferDefaultMarket(currentPath));
  }, [currentPath]);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrorMessage(null);

    // Silent bot honeypot check
    if (honeypot.trim() !== '') {
      return;
    }

    const cleanUrl = normalizeWebsiteUrl(websiteUrl);
    const trimmedEmail = workEmail.trim();
    const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail);

    if (!cleanUrl) {
      setErrorMessage(
        'Please enter a valid domain or website URL (e.g., example.ie).'
      );
      return;
    }

    if (!emailValid) {
      setErrorMessage(
        'Please enter a valid work email address so we can deliver your report.'
      );
      return;
    }

    setIsSubmitting(true);

    const payload = {
      website_url: cleanUrl,
      work_email: trimmedEmail,
      primary_goal: primaryGoal,
      target_market: targetMarket,
      source_page: window.location.pathname,
      submitted_at: new Date().toISOString(),
    };

    const webhookEndpoint = (
      import.meta.env.VITE_AUDIT_WEBHOOK_URL as string | undefined
    )?.trim();

    try {
      if (webhookEndpoint && !webhookEndpoint.includes('your-n8n-instance.com')) {
        const res = await fetch(webhookEndpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
        });
        if (!res.ok) {
          throw new Error(`Webhook status ${res.status}`);
        }
      }

      // Fire GA4 conversion event when gtag is present
      if (typeof window.gtag === 'function') {
        window.gtag('event', 'generate_lead', {
          event_category: 'Audit Magnet',
          event_label: targetMarket,
          value: 1,
        });
      }

      setSubmitted({
        cleanUrl,
        email: trimmedEmail,
        goal: primaryGoal,
        market: targetMarket,
        referenceId: `5D-${new Date().getFullYear()}-${String(
          Math.floor(1000 + Math.random() * 9000)
        )}`,
      });
    } catch {
      setErrorMessage(
        'Network error submitting request. Please try again or email us directly at hello@5digital.net.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    setSubmitted(null);
    setWebsiteUrl('');
    setWorkEmail('');
    setErrorMessage(null);
  };

  return (
    <section
      id="audit-form"
      aria-labelledby="audit-form-heading"
      className="border-t border-[var(--color-border-hairline)] bg-[var(--color-surface-subtle)] py-16 lg:py-24"
    >
      <div className="container-shell">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
          {/* Left Column: 5-Point Engineering Review Summary */}
          <div className="lg:col-span-5">
            <p className="font-mono text-[13px] font-medium text-[var(--color-brand-cobalt)]">
              Free 24-Hour Engineering Review
            </p>
            <h2
              id="audit-form-heading"
              className="mt-2.5 font-[var(--font-display)] text-[clamp(1.75rem,3vw,2.35rem)] font-bold leading-[1.15] text-[var(--color-brand-navy)]"
            >
              Get Your 5-Point Website &amp; SEO Audit
            </h2>
            <p className="mt-4 text-[15.5px] leading-[1.65] text-[var(--color-ink-secondary)]">
              Submit your URL below. A senior engineer will manually inspect your Core Web
              Vitals, on-page SEO gaps, conversion friction, and automation
              opportunities—delivered to your inbox within 24 hours.
            </p>

            <ol className="mt-7 space-y-3 border-t border-[var(--color-border-hairline)] pt-6">
              {FIVE_POINT_CHECKS.map((item, idx) => (
                <li
                  key={item}
                  className="flex items-start gap-3 text-[14px] leading-[1.55] text-[var(--color-ink-secondary)]"
                >
                  <span className="font-mono text-[12.5px] font-medium text-[var(--color-brand-cobalt)] tabular-nums pt-0.5">
                    0{idx + 1}.
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ol>

            <div className="mt-7 flex items-center gap-2.5 text-[13.5px] text-[var(--color-ink-muted)]">
              <Mail
                className="h-4 w-4 shrink-0 text-[var(--color-brand-cobalt)]"
                aria-hidden="true"
              />
              <span>Direct engineering desk:</span>
              <a
                href={`mailto:${BRAND_INFO.email}`}
                className="font-mono font-medium text-[var(--color-brand-navy)] hover:text-[var(--color-brand-cobalt)]"
              >
                {BRAND_INFO.email}
              </a>
            </div>
          </div>

          {/* Right Column: Interactive Audit Capture Form (Honeypot + URL Norm + Webhook + GA4) */}
          <div className="lg:col-span-7">
            <div className="rounded-[var(--radius-lg)] border border-[var(--color-border-hairline)] bg-white p-6 sm:p-8 shadow-[var(--shadow-card)]">
              {submitted ? (
                <div role="status" aria-live="polite" className="py-4">
                  <div className="flex items-start gap-3">
                    <CheckCircle2
                      className="mt-0.5 h-6 w-6 shrink-0 text-[var(--color-semantic-success)]"
                      aria-hidden="true"
                    />
                    <div>
                      <h3 className="font-[var(--font-display)] text-[20px] font-bold text-[var(--color-brand-navy)]">
                        Audit Request Received
                      </h3>
                      <p className="mt-1.5 text-[14.5px] leading-[1.65] text-[var(--color-ink-secondary)]">
                        We have queued{' '}
                        <span className="font-mono text-[13.5px] font-semibold text-[var(--color-brand-navy)]">
                          {submitted.cleanUrl}
                        </span>{' '}
                        for manual inspection. Expect your 5-point technical and conversion
                        report at{' '}
                        <span className="font-mono text-[13.5px] text-[var(--color-brand-navy)]">
                          {submitted.email}
                        </span>{' '}
                        within 24 hours.
                      </p>
                    </div>
                  </div>

                  <dl className="mt-6 grid grid-cols-1 gap-3 border-y border-[var(--color-border-hairline)] py-4 text-[13px] sm:grid-cols-3">
                    <div>
                      <dt className="text-[var(--color-ink-muted)]">Reference</dt>
                      <dd className="mt-0.5 font-mono font-medium text-[var(--color-brand-navy)] tabular-nums">
                        {submitted.referenceId}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-[var(--color-ink-muted)]">Priority</dt>
                      <dd className="mt-0.5 font-medium text-[var(--color-brand-navy)]">
                        {submitted.goal}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-[var(--color-ink-muted)]">Market</dt>
                      <dd className="mt-0.5 font-medium text-[var(--color-brand-navy)]">
                        {submitted.market}
                      </dd>
                    </div>
                  </dl>

                  <div className="mt-6">
                    <button
                      type="button"
                      onClick={handleReset}
                      className="inline-flex min-h-[42px] items-center justify-center rounded-[var(--radius-md)] border border-[var(--color-border-strong)] bg-white px-4 py-2 text-[13.5px] font-medium text-[var(--color-brand-navy)] transition-colors hover:bg-[var(--color-canvas)] cursor-pointer"
                    >
                      Submit another website
                    </button>
                  </div>
                </div>
              ) : (
                <form
                  id="fiveDigitalAuditForm"
                  onSubmit={handleSubmit}
                  noValidate
                  className="space-y-5"
                >
                  {/* Honeypot field for bot protection */}
                  <div className="hidden" aria-hidden="true">
                    <label htmlFor="company_fax">Leave this blank</label>
                    <input
                      type="text"
                      id="company_fax"
                      name="company_fax"
                      tabIndex={-1}
                      autoComplete="off"
                      value={honeypot}
                      onChange={(e) => setHoneypot(e.target.value)}
                    />
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="audit-website"
                        className="block text-[13.5px] font-medium text-[var(--color-brand-navy)]"
                      >
                        Website URL{' '}
                        <span className="text-[var(--color-semantic-error)]">*</span>
                      </label>
                      <input
                        id="audit-website"
                        name="website_url"
                        type="text"
                        placeholder="yourcompany.ie or https://..."
                        required
                        value={websiteUrl}
                        onChange={(e) => {
                          setWebsiteUrl(e.target.value);
                          if (errorMessage) setErrorMessage(null);
                        }}
                        className="mt-1.5 block w-full rounded-[var(--radius-md)] border border-[var(--color-border-strong)] bg-[var(--color-canvas)] px-3.5 py-2.5 text-[14.5px] text-[var(--color-ink-primary)] placeholder:text-[var(--color-ink-muted)] transition-colors focus:bg-white hover:border-[var(--color-ink-muted)]"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="audit-email"
                        className="block text-[13.5px] font-medium text-[var(--color-brand-navy)]"
                      >
                        Work Email{' '}
                        <span className="text-[var(--color-semantic-error)]">*</span>
                      </label>
                      <input
                        id="audit-email"
                        name="work_email"
                        type="email"
                        autoComplete="email"
                        placeholder="you@company.com"
                        required
                        value={workEmail}
                        onChange={(e) => {
                          setWorkEmail(e.target.value);
                          if (errorMessage) setErrorMessage(null);
                        }}
                        className="mt-1.5 block w-full rounded-[var(--radius-md)] border border-[var(--color-border-strong)] bg-[var(--color-canvas)] px-3.5 py-2.5 text-[14.5px] text-[var(--color-ink-primary)] placeholder:text-[var(--color-ink-muted)] transition-colors focus:bg-white hover:border-[var(--color-ink-muted)]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="primary_goal"
                        className="block text-[13.5px] font-medium text-[var(--color-brand-navy)]"
                      >
                        Primary Growth Priority
                      </label>
                      <select
                        id="primary_goal"
                        name="primary_goal"
                        value={primaryGoal}
                        onChange={(e) =>
                          setPrimaryGoal(e.target.value as GrowthPriority)
                        }
                        className="mt-1.5 block w-full rounded-[var(--radius-md)] border border-[var(--color-border-strong)] bg-[var(--color-canvas)] px-3.5 py-2.5 text-[14.5px] text-[var(--color-ink-primary)] transition-colors focus:bg-white hover:border-[var(--color-ink-muted)]"
                      >
                        {PRIORITY_OPTIONS.map((option) => (
                          <option key={option} value={option}>
                            {option}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="target_market"
                        className="block text-[13.5px] font-medium text-[var(--color-brand-navy)]"
                      >
                        Primary Market / Region
                      </label>
                      <select
                        id="target_market"
                        name="target_market"
                        value={targetMarket}
                        onChange={(e) =>
                          setTargetMarket(e.target.value as TargetMarket)
                        }
                        className="mt-1.5 block w-full rounded-[var(--radius-md)] border border-[var(--color-border-strong)] bg-[var(--color-canvas)] px-3.5 py-2.5 text-[14.5px] text-[var(--color-ink-primary)] transition-colors focus:bg-white hover:border-[var(--color-ink-muted)]"
                      >
                        {MARKET_OPTIONS.map((option) => (
                          <option key={option.value} value={option.value}>
                            {option.label}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {errorMessage && (
                    <div
                      role="alert"
                      className="flex items-start gap-2 rounded-[var(--radius-md)] border border-red-200 bg-[var(--color-semantic-error-bg)] px-3.5 py-3 text-[13px] font-medium text-[var(--color-semantic-error)]"
                    >
                      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>{errorMessage}</span>
                    </div>
                  )}

                  <div className="pt-1">
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-[var(--radius-md)] bg-[var(--color-brand-cobalt)] px-6 py-3 text-[14.5px] font-semibold text-white transition-colors duration-150 hover:bg-[var(--color-brand-hover)] disabled:opacity-70 cursor-pointer"
                    >
                      <span>
                        {isSubmitting ? 'Queuing Audit...' : 'Send My Free 5-Point Audit'}
                      </span>
                      {!isSubmitting && (
                        <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                      )}
                    </button>

                    <p className="mt-3 text-center text-[12.5px] text-[var(--color-ink-muted)]">
                      100% manual review <span aria-hidden="true">•</span> Zero automated
                      spam <span aria-hidden="true">•</span> Mutual NDA available upon
                      request
                    </p>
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
