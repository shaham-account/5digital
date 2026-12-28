import { ArrowRight, Check } from 'lucide-react';
import { usePageSeo } from '../hooks/usePageSeo';

interface ProcessPageProps {
  onNavigate: (href: string) => void;
  onScrollToAudit: () => void;
}

const TRUST_PILLARS = [
  {
    index: '01.',
    title: '100% Intellectual Property Transfer',
    summary:
      'You own every line of code, repository, n8n JSON blueprint, and cloud credential upon final payment.',
    checks: [
      'Code pushed directly into your own GitHub/GitLab or transferred cleanly at launch',
      'Domains, hosting, Stripe, and LLM API accounts remain billed in your company name',
      'Zero proprietary agency page-builders or hidden lock-in scripts',
    ],
  },
  {
    index: '02.',
    title: '50/50 Milestone Escrow',
    summary:
      '50% to start, 50% only after you verify the working build on staging against agreed acceptance criteria.',
    checks: [
      'Written fixed-scope specification frozen before deposit is funded',
      'Live staging URL or test workflow execution shared mid-sprint',
      'Up to 2 focused revision rounds included prior to final milestone sign-off',
    ],
  },
  {
    index: '03.',
    title: 'Mutual NDA & GDPR Hygiene',
    summary:
      'Strict confidentiality and zero retention of customer personally identifiable information (PII).',
    checks: [
      'Standard Mutual NDA executed before accessing private repositories or CRM data',
      'Synthetic or anonymized datasets used exclusively in development & staging',
      'Scoped least-privilege API keys rotated or revoked immediately upon handover',
    ],
  },
  {
    index: '04.',
    title: 'European Timezone Alignment',
    summary:
      '4–6 hours daily weekday overlap with GMT/IST and CET so remote delivery feels local.',
    checks: [
      'Ireland (GMT/IST): 09:00–14:00 live overlap for Slack & Zoom reviews',
      'Netherlands & Central Europe (CET): 09:00–15:00 live collaboration window',
      'Estonia (EET): 09:00–16:00 live synchronous engineering overlap',
    ],
  },
];

const OVERLAP_BARS = [
  {
    region: 'Ireland · Dublin (GMT/IST)',
    localHours: '09:00 – 14:00',
    pktHours: '14:00 – 19:00 PKT',
    overlap: '5 hrs',
    left: '10%',
    width: '56%',
  },
  {
    region: 'Netherlands · Amsterdam (CET)',
    localHours: '09:00 – 15:00',
    pktHours: '13:00 – 19:00 PKT',
    overlap: '6 hrs',
    left: '15%',
    width: '66%',
  },
  {
    region: 'Estonia · Tallinn (EET)',
    localHours: '09:00 – 16:00',
    pktHours: '12:00 – 19:00 PKT',
    overlap: '7 hrs',
    left: '20%',
    width: '74%',
  },
];

export function ProcessPage({ onNavigate, onScrollToAudit }: ProcessPageProps) {
  usePageSeo({
    title: 'How We Work Remotely | IP Ownership, Escrow & NDA | 5Digital',
    description:
      "Discover 5Digital's transparent remote engineering workflow. 50/50 milestone payments, 100% IP transfer, GDPR data hygiene, and European timezone overlap.",
    path: '/process/',
  });

  const handleLink = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    onNavigate(href);
  };

  return (
    <>
      {/* Hero */}
      <section className="border-b border-[var(--color-border-hairline)] bg-white">
        <div className="container-shell py-14 lg:py-20">
          <div className="max-w-4xl">
            <p className="font-mono text-[13px] font-medium text-[var(--color-brand-cobalt)]">
              Remote Transparency &amp; Governance
            </p>
            <h1 className="mt-4 font-[var(--font-display)] text-[clamp(2.15rem,4vw,3.4rem)] font-bold leading-[1.09] tracking-[-0.03em] text-[var(--color-brand-navy)]">
              Remote Execution Built on Transparency, Security &amp; Accountability
            </h1>
            <p className="mt-5 max-w-[65ch] text-[16.5px] leading-[1.65] text-[var(--color-ink-secondary)]">
              We operate as a dedicated remote engineering team from Pakistan serving
              European businesses. Here is exactly how we protect your code, data, and
              budget.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-5">
              <a
                href="#audit-form"
                onClick={(e) => {
                  e.preventDefault();
                  onScrollToAudit();
                }}
                className="inline-flex min-h-[48px] items-center justify-center rounded-[var(--radius-md)] bg-[var(--color-brand-cobalt)] px-6 py-3 text-[14.5px] font-semibold text-white transition-colors duration-150 hover:bg-[var(--color-brand-hover)] whitespace-nowrap shrink-0"
              >
                Request a Free 24-Hr Audit
              </a>
              <a
                href="/pricing/"
                onClick={(e) => handleLink(e, '/pricing/')}
                className="inline-flex min-h-[44px] items-center gap-1.5 text-[14.5px] font-medium text-[var(--color-brand-navy)] transition-colors hover:text-[var(--color-brand-cobalt)] whitespace-nowrap shrink-0"
              >
                <span>Inspect fixed-price sprints</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 4 Trust Pillars */}
      <section className="py-16 lg:py-24">
        <div className="container-shell">
          <div className="max-w-2xl">
            <p className="text-[13px] font-medium text-[var(--color-brand-cobalt)]">
              Four Non-Negotiable Safeguards
            </p>
            <h2 className="mt-2 font-[var(--font-display)] text-[clamp(1.75rem,3vw,2.35rem)] font-bold leading-[1.15] text-[var(--color-brand-navy)]">
              How Every Sprint Is Protected From Kickoff to Handover
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-2">
            {TRUST_PILLARS.map((pillar) => (
              <article
                key={pillar.title}
                className="rounded-[var(--radius-lg)] border border-[var(--color-border-hairline)] bg-white p-6 sm:p-8 shadow-[var(--shadow-card)]"
              >
                <span className="font-mono text-[13px] font-medium text-[var(--color-brand-cobalt)] tabular-nums">
                  {pillar.index}
                </span>
                <h3 className="mt-2.5 font-[var(--font-display)] text-[21px] font-bold text-[var(--color-brand-navy)]">
                  {pillar.title}
                </h3>
                <p className="mt-2.5 text-[15px] leading-[1.6] text-[var(--color-ink-secondary)]">
                  {pillar.summary}
                </p>

                <ul className="mt-5 space-y-2.5 border-t border-[var(--color-border-hairline)] pt-5">
                  {pillar.checks.map((check) => (
                    <li
                      key={check}
                      className="flex items-start gap-2.5 text-[14px] leading-[1.55] text-[var(--color-ink-secondary)]"
                    >
                      <Check
                        className="mt-1 h-4 w-4 shrink-0 text-[var(--color-brand-cobalt)]"
                        aria-hidden="true"
                      />
                      <span>{check}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Live European Timezone Overlap Schedule */}
      <section className="border-t border-[var(--color-border-hairline)] bg-white py-16 lg:py-24">
        <div className="container-shell">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-5">
              <p className="text-[13px] font-medium text-[var(--color-brand-cobalt)]">
                Real-Time Communication
              </p>
              <h2 className="mt-2 font-[var(--font-display)] text-[clamp(1.75rem,3vw,2.25rem)] font-bold leading-[1.15] text-[var(--color-brand-navy)]">
                Direct Engineering Overlap Across Europe
              </h2>
              <p className="mt-3.5 text-[15px] leading-[1.65] text-[var(--color-ink-secondary)]">
                Pakistan Standard Time (UTC+5) aligns cleanly with European morning and
                early-afternoon working hours—meaning staging reviews, Slack threads, and
                production launches happen live during your workday.
              </p>
            </div>

            <div className="lg:col-span-7">
              <div className="rounded-[var(--radius-lg)] border border-[var(--color-border-hairline)] bg-[var(--color-canvas)] p-6 sm:p-8">
                <div className="space-y-6">
                  {OVERLAP_BARS.map((row) => (
                    <div key={row.region}>
                      <div className="flex flex-wrap items-baseline justify-between gap-2 text-[13.5px]">
                        <span className="font-[var(--font-display)] font-semibold text-[var(--color-brand-navy)]">
                          {row.region}
                        </span>
                        <span className="font-mono text-[12px] text-[var(--color-ink-muted)] tabular-nums">
                          {row.localHours} ({row.overlap}) · {row.pktHours}
                        </span>
                      </div>
                      <div className="mt-2.5 h-2.5 w-full overflow-hidden rounded-full bg-[var(--color-border-hairline)]">
                        <div
                          className="h-full rounded-full bg-[var(--color-brand-cobalt)]"
                          style={{ marginLeft: row.left, width: row.width }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
