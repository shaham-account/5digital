import { useMemo } from 'react';
import { ArrowRight, Check, Shield } from 'lucide-react';
import { usePageSeo } from '../hooks/usePageSeo';

interface SaasMvpPageProps {
  onNavigate: (href: string) => void;
  onScrollToAudit: () => void;
}

const FOUNDER_SPRINTS = [
  {
    id: 'Sprint A',
    name: 'Clickable Prototype & Architecture Spec',
    price: '$249',
    turnaround: '5–7 Days',
    summary:
      'An investor-ready clickable prototype for SaaS founders validating user flows, pitch decks, and engineering scope before writing production backend code.',
    deliverables: [
      'Up to 8 interactive, clickable Figma screens covering core user journeys',
      'End-to-end user flow mapping and edge-state UX annotations',
      'Relational database schema diagram (Postgres / Supabase / Firestore)',
      'Prioritized technical build roadmap & realistic post-MVP cost spec',
    ],
    highlighted: false,
  },
  {
    id: 'Sprint B',
    name: 'Functional Micro-SaaS MVP',
    price: '$499',
    turnaround: '10–14 Days',
    summary:
      'Focused startup MVP development delivering a live, deployed single-feature web app ready for real early-adopter signups and paid validation.',
    deliverables: [
      'Working Next.js + Supabase or Firebase production web application',
      'Email/password or OAuth user authentication & protected dashboard',
      '1 core utility or API integration (e.g., OpenAI wrapper or n8n webhook)',
      'Stripe Checkout subscription/one-time billing + 100% GitHub handover',
    ],
    highlighted: true,
  },
];

const TEN_DAY_TIMELINE = [
  {
    days: 'Days 1–2',
    step: '01.',
    title: 'Wireframes & DB Schema',
    detail:
      'Lock core user stories, validate database entities, finalize UI wireframes, and freeze fixed scope before writing code.',
  },
  {
    days: 'Days 3–7',
    step: '02.',
    title: 'Core Build & API Wiring',
    detail:
      'Implement Next.js UI, Supabase/Firebase authentication, Stripe checkout, and your primary utility or OpenAI API workflow.',
  },
  {
    days: 'Days 8–9',
    step: '03.',
    title: 'QA & Staging Review',
    detail:
      'Test live flows on a private staging URL across desktop and mobile, resolving edge cases across two structured review checkpoints.',
  },
  {
    days: 'Day 10',
    step: '04.',
    title: 'GitHub Repo & Vercel/Cloud Handover',
    detail:
      'Deploy to your production Vercel or EU cloud account, transfer full GitHub ownership, environment templates, and walk through the codebase.',
  },
];

export function SaasMvpPage({ onNavigate, onScrollToAudit }: SaasMvpPageProps) {
  const jsonLd = useMemo(
    () => ({
      '@context': 'https://schema.org',
      '@type': 'Service',
      name: 'SaaS MVP Development & Rapid Prototyping Services',
      serviceType: 'SaaS MVP Development',
      provider: {
        '@type': 'Organization',
        name: '5Digital',
        url: 'https://5digital.net/',
      },
      areaServed: ['IE', 'NL', 'EE', 'EU'],
      description:
        'Validate your software idea without spending tens of thousands. Clickable SaaS prototypes and functional micro-MVPs from $249.',
      offers: [
        {
          '@type': 'Offer',
          name: 'Clickable Prototype & Architecture Spec',
          price: '249',
          priceCurrency: 'USD',
        },
        {
          '@type': 'Offer',
          name: 'Functional Micro-SaaS MVP',
          price: '499',
          priceCurrency: 'USD',
        },
      ],
    }),
    []
  );

  usePageSeo({
    title: 'SaaS MVP Development & Rapid Prototyping Services | 5Digital',
    description:
      'Validate your software idea without spending tens of thousands. Clickable SaaS prototypes and functional micro-MVPs from $249.',
    path: '/saas-mvp-development/',
    jsonLd,
  });

  const handleLink = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    onNavigate(href);
  };

  return (
    <>
      {/* 1. HERO SECTION */}
      <section className="border-b border-[var(--color-border-hairline)] bg-white">
        <div className="container-shell py-14 lg:py-20">
          <div className="text-[13px] text-[var(--color-ink-muted)]">
            <a
              href="/"
              onClick={(e) => handleLink(e, '/')}
              className="hover:text-[var(--color-brand-navy)]"
            >
              Home
            </a>
            <span aria-hidden="true" className="mx-2">/</span>
            <span>Services</span>
            <span aria-hidden="true" className="mx-2">/</span>
            <span className="text-[var(--color-brand-navy)]">SaaS MVP Prototypes</span>
          </div>

          <div className="mt-6 max-w-4xl">
            <p className="font-mono text-[13px] font-medium text-[var(--color-brand-cobalt)] tabular-nums">
              SaaS MVP Development Agency <span aria-hidden="true">·</span> Fixed-Scope
              Founder Sprints <span aria-hidden="true">·</span> From $249
            </p>

            <h1 className="mt-4 font-[var(--font-display)] text-[clamp(2.15rem,4vw,3.45rem)] font-bold leading-[1.09] tracking-[-0.03em] text-[var(--color-brand-navy)]">
              Turn Your Software Idea Into a Clickable Prototype or Micro-MVP
            </h1>

            <p className="mt-5 max-w-[65ch] text-[16.5px] leading-[1.65] text-[var(--color-ink-secondary)]">
              Validate user demand, pitch investors, or launch a focused micro-SaaS utility
              with pragmatic, fixed-budget engineering sprints under $500.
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
                Scope Your MVP Sprint
              </a>

              <a
                href="/pricing/"
                onClick={(e) => handleLink(e, '/pricing/')}
                className="inline-flex min-h-[44px] items-center gap-1.5 text-[14.5px] font-medium text-[var(--color-brand-navy)] transition-colors hover:text-[var(--color-brand-cobalt)] whitespace-nowrap shrink-0"
              >
                <span>Compare all fixed packages</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 2. REALITY-CHECK & SCOPE TRANSPARENCY CALLOUT */}
      <section className="py-14 lg:py-18">
        <div className="container-shell">
          <div className="rounded-[var(--radius-lg)] border border-[var(--color-border-strong)] bg-white p-6 sm:p-9 shadow-[var(--shadow-card)]">
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
              <div className="lg:col-span-4">
                <div className="inline-flex items-center gap-2 text-[13px] font-medium text-[var(--color-brand-cobalt)]">
                  <Shield className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Honest Engineering Expectations</span>
                </div>
                <h2 className="mt-2 font-[var(--font-display)] text-[clamp(1.45rem,2.4vw,1.9rem)] font-bold leading-[1.2] text-[var(--color-brand-navy)]">
                  Pragmatic Scoping for Early-Stage Founders
                </h2>
              </div>

              <div className="lg:col-span-8">
                <p className="text-[16px] leading-[1.7] text-[var(--color-brand-navy)] font-medium">
                  “A full-scale multi-tenant enterprise SaaS cannot be built for $500.
                  Instead, our sub-$500 sprints are engineered to get you past the
                  ‘zero-to-one’ hurdle—delivering either an investor-ready interactive
                  Figma prototype or a single-feature functional micro-SaaS.”
                </p>
                <p className="mt-3.5 text-[14.5px] leading-[1.65] text-[var(--color-ink-secondary)]">
                  Affordable software development for startups only works when scope is
                  ruthlessly focused. By isolating your single highest-value workflow first,
                  you prove real customer willingness to pay before raising capital or
                  hiring full-time engineers.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. TWO FIXED-SCOPE FOUNDER SPRINTS */}
      <section className="border-t border-[var(--color-border-hairline)] bg-white py-16 lg:py-24">
        <div className="container-shell">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl">
              <p className="text-[13px] font-medium text-[var(--color-brand-cobalt)]">
                Fixed-Budget Founder Options
              </p>
              <h2 className="mt-2 font-[var(--font-display)] text-[clamp(1.75rem,3vw,2.4rem)] font-bold leading-[1.15] text-[var(--color-brand-navy)]">
                Choose Your Validation Sprint
              </h2>
            </div>
            <p className="text-[13.5px] text-[var(--color-ink-muted)]">
              Mutual NDA before discovery · 100% IP &amp; GitHub transfer
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-2">
            {FOUNDER_SPRINTS.map((sprint) => (
              <article
                key={sprint.id}
                className={`flex flex-col justify-between rounded-[var(--radius-lg)] border p-7 sm:p-8 ${
                  sprint.highlighted
                    ? 'border-[var(--color-brand-cobalt)] bg-white shadow-[var(--shadow-card)]'
                    : 'border-[var(--color-border-hairline)] bg-[var(--color-canvas)]'
                }`}
              >
                <div>
                  <div className="flex items-baseline justify-between gap-4 border-b border-[var(--color-border-hairline)] pb-4">
                    <span className="font-mono text-[13px] font-medium text-[var(--color-brand-cobalt)] tabular-nums">
                      {sprint.id} · {sprint.turnaround}
                    </span>
                    <span className="font-mono text-[28px] font-bold text-[var(--color-brand-navy)] tabular-nums">
                      {sprint.price}
                    </span>
                  </div>

                  <h3 className="mt-5 font-[var(--font-display)] text-[22px] font-bold text-[var(--color-brand-navy)]">
                    {sprint.name}
                  </h3>
                  <p className="mt-2.5 text-[14.5px] leading-[1.65] text-[var(--color-ink-secondary)]">
                    {sprint.summary}
                  </p>

                  <ul className="mt-6 space-y-3">
                    {sprint.deliverables.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-[14px] leading-[1.55] text-[var(--color-ink-secondary)]"
                      >
                        <Check
                          className="mt-1 h-4 w-4 shrink-0 text-[var(--color-brand-cobalt)]"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8 border-t border-[var(--color-border-hairline)] pt-6">
                  <a
                    href="#audit-form"
                    onClick={(e) => {
                      e.preventDefault();
                      onScrollToAudit();
                    }}
                    className={`flex min-h-[46px] w-full items-center justify-center rounded-[var(--radius-md)] px-5 py-2.5 text-[14.5px] font-semibold transition-colors ${
                      sprint.highlighted
                        ? 'bg-[var(--color-brand-cobalt)] text-white hover:bg-[var(--color-brand-hover)]'
                        : 'border border-[var(--color-border-strong)] bg-white text-[var(--color-brand-navy)] hover:border-[var(--color-brand-navy)]'
                    }`}
                  >
                    Book {sprint.id} ({sprint.price})
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 4. 10-DAY SPRINT TIMELINE */}
      <section className="border-t border-[var(--color-border-hairline)] bg-[var(--color-canvas)] py-16 lg:py-24">
        <div className="container-shell">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl">
              <p className="text-[13px] font-medium text-[var(--color-brand-cobalt)]">
                Execution Cadence
              </p>
              <h2 className="mt-2 font-[var(--font-display)] text-[clamp(1.75rem,3vw,2.4rem)] font-bold leading-[1.15] text-[var(--color-brand-navy)]">
                From Idea to Working Build in 10 Days
              </h2>
            </div>
            <a
              href="/process/"
              onClick={(e) => handleLink(e, '/process/')}
              className="inline-flex items-center gap-1.5 text-[14px] font-medium text-[var(--color-brand-cobalt)] hover:text-[var(--color-brand-hover)] whitespace-nowrap shrink-0"
            >
              <span>Review IP &amp; escrow terms</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>

          <ol className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4">
            {TEN_DAY_TIMELINE.map((phase) => (
              <li
                key={phase.days}
                className="flex flex-col justify-between rounded-[var(--radius-lg)] border border-[var(--color-border-hairline)] bg-white p-6"
              >
                <div>
                  <div className="flex items-baseline justify-between gap-2 border-b border-[var(--color-border-hairline)] pb-3">
                    <span className="font-mono text-[13px] font-semibold text-[var(--color-brand-cobalt)] tabular-nums">
                      {phase.days}
                    </span>
                    <span className="font-mono text-[12px] text-[var(--color-ink-muted)] tabular-nums">
                      {phase.step}
                    </span>
                  </div>
                  <h3 className="mt-4 font-[var(--font-display)] text-[17.5px] font-semibold text-[var(--color-brand-navy)]">
                    {phase.title}
                  </h3>
                  <p className="mt-2.5 text-[14px] leading-[1.6] text-[var(--color-ink-secondary)]">
                    {phase.detail}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </>
  );
}
