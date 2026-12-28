import { Mail } from 'lucide-react';
import { BRAND_INFO } from '../config/navigation';
import { usePageSeo } from '../hooks/usePageSeo';

interface RouteViewProps {
  onNavigate: (href: string) => void;
  onScrollToAudit: () => void;
}

export function ContactView({ onScrollToAudit }: RouteViewProps) {
  usePageSeo({
    title: 'Contact 5Digital | Request a Scope or 24-Hr Audit',
    description:
      'Contact 5Digital directly for fixed-price web development, n8n AI automation, or SaaS MVP prototypes. 4–6 hour weekday CET/GMT overlap.',
    path: '/contact/',
  });

  return (
    <section className="bg-white py-14 lg:py-20">
      <div className="container-shell">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="text-[13px] font-medium text-[var(--color-brand-cobalt)]">
              Direct Engineering Desk
            </p>
            <h1 className="mt-2.5 font-[var(--font-display)] text-[clamp(2rem,3.6vw,3rem)] font-bold leading-[1.1] text-[var(--color-brand-navy)]">
              Speak directly with the engineers scoping your sprint.
            </h1>
            <p className="mt-4 max-w-[58ch] text-[16px] leading-[1.65] text-[var(--color-ink-secondary)]">
              No sales gatekeepers or discovery-call loops. Use the 24-hour audit form
              below or email your brief directly for a fixed-scope response within one
              business day.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-4">
              <a
                href="#audit-form"
                onClick={(e) => {
                  e.preventDefault();
                  onScrollToAudit();
                }}
                className="inline-flex min-h-[46px] items-center justify-center rounded-[var(--radius-md)] bg-[var(--color-brand-cobalt)] px-6 py-2.5 text-[14.5px] font-semibold text-white transition-colors hover:bg-[var(--color-brand-hover)]"
              >
                Jump to 24-Hr Audit Form
              </a>
              <a
                href={`mailto:${BRAND_INFO.email}`}
                className="inline-flex min-h-[46px] items-center gap-2 rounded-[var(--radius-md)] border border-[var(--color-border-strong)] px-5 py-2.5 font-mono text-[14px] font-medium text-[var(--color-brand-navy)] hover:border-[var(--color-brand-navy)]"
              >
                <Mail className="h-4 w-4 text-[var(--color-brand-cobalt)]" aria-hidden="true" />
                <span>{BRAND_INFO.email}</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-[var(--radius-lg)] border border-[var(--color-border-hairline)] bg-[var(--color-canvas)] p-6 sm:p-7">
              <h2 className="font-[var(--font-display)] text-[15px] font-semibold text-[var(--color-brand-navy)]">
                Live Overlap &amp; Response Windows
              </h2>
              <dl className="mt-5 divide-y divide-[var(--color-border-hairline)] text-[14px]">
                <div className="flex items-baseline justify-between py-3">
                  <dt className="text-[var(--color-ink-muted)]">Ireland (GMT/IST)</dt>
                  <dd className="font-mono font-medium text-[var(--color-brand-navy)] tabular-nums">
                    09:00–14:00
                  </dd>
                </div>
                <div className="flex items-baseline justify-between py-3">
                  <dt className="text-[var(--color-ink-muted)]">Netherlands (CET)</dt>
                  <dd className="font-mono font-medium text-[var(--color-brand-navy)] tabular-nums">
                    09:00–15:00
                  </dd>
                </div>
                <div className="flex items-baseline justify-between py-3">
                  <dt className="text-[var(--color-ink-muted)]">Estonia (EET)</dt>
                  <dd className="font-mono font-medium text-[var(--color-brand-navy)] tabular-nums">
                    09:00–16:00
                  </dd>
                </div>
                <div className="flex items-baseline justify-between py-3">
                  <dt className="text-[var(--color-ink-muted)]">Audit Response SLA</dt>
                  <dd className="font-mono font-medium text-[var(--color-brand-cobalt)] tabular-nums">
                    Within 24 Hours
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function LegalView({ type }: { type: 'privacy' | 'terms' }) {
  const isPrivacy = type === 'privacy';

  usePageSeo({
    title: isPrivacy
      ? 'Privacy Policy & GDPR Data Hygiene | 5Digital'
      : 'Terms of Service | 5Digital',
    description: isPrivacy
      ? 'How 5Digital handles inquiry data and enforces GDPR-aware data hygiene across remote European engineering sprints.'
      : 'Fixed-price sprint terms, 50/50 milestone escrow, and 100% client IP ownership terms for 5Digital.net.',
    path: isPrivacy ? '/privacy-policy/' : '/terms-of-service/',
  });

  return (
    <section className="bg-white py-14 lg:py-20">
      <div className="container-shell max-w-3xl">
        <p className="text-[13px] font-medium text-[var(--color-brand-cobalt)]">
          Legal &amp; Governance · {BRAND_INFO.domain}
        </p>
        <h1 className="mt-2 font-[var(--font-display)] text-[clamp(1.85rem,3vw,2.5rem)] font-bold text-[var(--color-brand-navy)]">
          {isPrivacy ? 'Privacy Policy & GDPR Data Hygiene' : 'Terms of Service'}
        </h1>
        <p className="mt-3 font-mono text-[12.5px] text-[var(--color-ink-muted)]">
          Effective: January 2026 · Contact: {BRAND_INFO.email}
        </p>

        <div className="mt-8 space-y-6 border-t border-[var(--color-border-hairline)] pt-8 text-[15px] leading-[1.7] text-[var(--color-ink-secondary)]">
          {isPrivacy ? (
            <>
              <p>
                5Digital collects only the business contact details and project briefs
                voluntarily submitted through our 24-hour audit form or direct email
                correspondence. We never sell, rent, or broker client contact records.
              </p>
              <p>
                During active engagements for European clients, development and staging
                environments operate exclusively on synthetic or anonymized datasets by
                default. Where production API access is strictly required, we use scoped
                least-privilege credentials rotated immediately upon handover.
              </p>
              <p>
                You may request export or permanent deletion of any project inquiry or
                correspondence at any time by writing to {BRAND_INFO.email}.
              </p>
            </>
          ) : (
            <>
              <p>
                All engineering, AI automation, and digital growth sprints delivered by
                5Digital are governed by a written Fixed-Price Statement of Work agreed
                prior to kickoff.
              </p>
              <p>
                Standard engagements follow a 50/50 milestone escrow structure: 50% funded
                at sprint kickoff and 50% released upon staging verification against the
                agreed acceptance criteria.
              </p>
              <p>
                Upon receipt of the final milestone payment, 100% intellectual property
                rights in all custom source code, workflow configurations, and creative
                deliverables transfer exclusively to the client.
              </p>
            </>
          )}
        </div>
      </div>
    </section>
  );
}
