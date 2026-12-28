import { useMemo } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { usePageSeo } from '../hooks/usePageSeo';

interface EstoniaMarketPageProps {
  onNavigate: (href: string) => void;
  onScrollToAudit: () => void;
}

const ESTONIAN_FOUNDER_PILLARS = [
  {
    index: '01.',
    title: 'Validate Demand Before Hiring Full-Time Engineers',
    detail:
      'Test market demand with a $249 clickable Figma prototype in Tallinn or a $499 functional micro-MVP before committing tens of thousands to full-time engineering hires or early equity dilution.',
  },
  {
    index: '02.',
    title: 'Digital-First, Paperless Execution Culture',
    detail:
      'Async Loom walkthroughs, structured Notion sprint boards, clean GitHub pull requests, and 6+ hours of daily EET overlap matching Estonia’s borderless e-Residency operating style.',
  },
  {
    index: '03.',
    title: 'Strict NDA & 100% Intellectual Property Transfer',
    detail:
      'Mutual NDA executed prior to discovery and complete GitHub, database, and cloud credential transfer upon final milestone sign-off—clean for European seed due diligence.',
  },
];

const ESTONIA_FOUNDER_SPRINTS = [
  {
    index: '01.',
    title: 'Investor-Ready Clickable Prototypes & DB Architecture',
    price: '$249 · 5–7 Days',
    href: '/saas-mvp-development/',
    summary:
      'Up to 8 interactive Figma screens, mapped user flows, relational database schema diagrams, and a pragmatic build roadmap designed for Tallinn pre-seed pitches and buyer validation.',
    ctaLabel: 'Explore Clickable Prototypes',
  },
  {
    index: '02.',
    title: 'Functional Micro-SaaS Builds (Next.js + Supabase + Stripe)',
    price: '$499 · 10–14 Days',
    href: '/saas-mvp-development/',
    summary:
      'Affordable software development for Estonia founders shipping a live, single-feature micro-SaaS with authentication, core OpenAI or API logic, and Stripe checkout in under two weeks.',
    ctaLabel: 'Explore Micro-SaaS Sprints',
  },
  {
    index: '03.',
    title: 'Automated SaaS Onboarding & Billing Workflows via n8n',
    price: 'From $149 · 3–7 Days',
    href: '/ai-automation/',
    summary:
      'Practical AI integration services for Tallinn SaaS teams—connecting Stripe subscriptions, user signup webhooks, CRM updates, and automated onboarding emails through self-hosted EU n8n.',
    ctaLabel: 'Explore AI & n8n Workflows',
  },
];

export function EstoniaMarketPage({
  onNavigate,
  onScrollToAudit,
}: EstoniaMarketPageProps) {
  const jsonLd = useMemo(
    () => ({
      '@context': 'https://schema.org',
      '@type': 'Service',
      name: 'SaaS MVP Development, Prototypes & AI Integrations for Estonia',
      serviceType: 'SaaS MVP Development, Rapid Prototyping and AI Integrations',
      provider: {
        '@type': 'Organization',
        name: '5Digital',
        url: 'https://5digital.net/',
      },
      areaServed: 'Estonia',
      description:
        'Rapid SaaS MVP prototyping, custom web apps, and API workflow integrations for Estonian startup founders and e-Residents in Tallinn and Tartu. Sprints from $249.',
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
        {
          '@type': 'Offer',
          name: 'n8n SaaS Onboarding & Billing Automation',
          price: '149',
          priceCurrency: 'USD',
        },
      ],
    }),
    []
  );

  usePageSeo({
    title: 'SaaS MVP Development, Prototypes & AI Integrations | Estonia | 5Digital',
    description:
      'Rapid SaaS MVP prototyping, custom web apps, and API workflow integrations for Estonian startup founders and e-Residents in Tallinn and Tartu. Sprints from $249.',
    path: '/estonia/',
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
            <span>Markets</span>
            <span aria-hidden="true" className="mx-2">/</span>
            <span className="text-[var(--color-brand-navy)]">Estonia</span>
          </div>

          <div className="mt-6 max-w-4xl">
            <p className="font-mono text-[13px] font-medium text-[var(--color-brand-cobalt)] tabular-nums">
              Tallinn · Tartu · Estonian e-Residency Founders{' '}
              <span aria-hidden="true">|</span> Sprints from $249
            </p>

            <h1 className="mt-4 font-[var(--font-display)] text-[clamp(2.15rem,4vw,3.45rem)] font-bold leading-[1.09] tracking-[-0.03em] text-[var(--color-brand-navy)]">
              Rapid SaaS Prototyping &amp; AI Integrations for Estonian Founders
            </h1>

            <p className="mt-5 max-w-[65ch] text-[16.5px] leading-[1.65] text-[var(--color-ink-secondary)]">
              Validate your software concept, build an investor-ready clickable prototype,
              or deploy a functional micro-SaaS in 7–14 days—engineered for Tallinn
              startups and Estonian e-Residency businesses.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-5">
              <a
                href="/saas-mvp-development/"
                onClick={(e) => handleLink(e, '/saas-mvp-development/')}
                className="inline-flex min-h-[48px] items-center justify-center rounded-[var(--radius-md)] bg-[var(--color-brand-cobalt)] px-6 py-3 text-[14.5px] font-semibold text-white transition-colors duration-150 hover:bg-[var(--color-brand-hover)] whitespace-nowrap shrink-0"
              >
                Scope Your SaaS Prototype
              </a>

              <a
                href="#audit-form"
                onClick={(e) => {
                  e.preventDefault();
                  onScrollToAudit();
                }}
                className="inline-flex min-h-[44px] items-center gap-1.5 text-[14.5px] font-medium text-[var(--color-brand-navy)] transition-colors hover:text-[var(--color-brand-cobalt)] whitespace-nowrap shrink-0"
              >
                <span>Request a 24-hr technical review</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 2. BUILT FOR LEAN ESTONIAN STARTUPS */}
      <section className="py-16 lg:py-24">
        <div className="container-shell">
          <div className="max-w-2xl">
            <p className="text-[13px] font-medium text-[var(--color-brand-cobalt)]">
              SaaS MVP Development Estonia
            </p>
            <h2 className="mt-2 font-[var(--font-display)] text-[clamp(1.75rem,3vw,2.4rem)] font-bold leading-[1.15] text-[var(--color-brand-navy)]">
              Validate Before You Raise or Scale
            </h2>
            <p className="mt-3 text-[15.5px] leading-[1.65] text-[var(--color-ink-secondary)]">
              Estonia’s startup ecosystem rewards capital efficiency and rapid shipping.
              Our fixed-price sprints help founders move from idea to testable software in
              days rather than quarters.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
            {ESTONIAN_FOUNDER_PILLARS.map((pillar) => (
              <article
                key={pillar.title}
                className="rounded-[var(--radius-lg)] border border-[var(--color-border-hairline)] bg-white p-6 sm:p-7"
              >
                <span className="font-mono text-[13px] font-medium text-[var(--color-brand-cobalt)] tabular-nums">
                  {pillar.index}
                </span>
                <h3 className="mt-3 font-[var(--font-display)] text-[19px] font-semibold text-[var(--color-brand-navy)]">
                  {pillar.title}
                </h3>
                <p className="mt-2.5 text-[14.5px] leading-[1.65] text-[var(--color-ink-secondary)]">
                  {pillar.detail}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 3. CORE FOUNDER SPRINTS */}
      <section className="border-t border-[var(--color-border-hairline)] bg-white py-16 lg:py-24">
        <div className="container-shell">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl">
              <p className="text-[13px] font-medium text-[var(--color-brand-cobalt)]">
                Fixed-Scope Product Sprints
              </p>
              <h2 className="mt-2 font-[var(--font-display)] text-[clamp(1.75rem,3vw,2.4rem)] font-bold leading-[1.15] text-[var(--color-brand-navy)]">
                Technical Sprints for Software &amp; Digital Founders
              </h2>
            </div>
            <div className="flex flex-wrap items-center gap-5 text-[14px]">
              <a
                href="/web-development/"
                onClick={(e) => handleLink(e, '/web-development/')}
                className="font-medium text-[var(--color-ink-secondary)] hover:text-[var(--color-brand-cobalt)] whitespace-nowrap"
              >
                SaaS Marketing Sites
              </a>
              <a
                href="/pricing/"
                onClick={(e) => handleLink(e, '/pricing/')}
                className="inline-flex items-center gap-1.5 font-medium text-[var(--color-brand-cobalt)] hover:text-[var(--color-brand-hover)] whitespace-nowrap"
              >
                <span>Full pricing table</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
            {ESTONIA_FOUNDER_SPRINTS.map((sprint) => (
              <a
                key={sprint.title}
                href={sprint.href}
                onClick={(e) => handleLink(e, sprint.href)}
                className="group flex flex-col justify-between rounded-[var(--radius-lg)] border border-[var(--color-border-hairline)] bg-[var(--color-canvas)] p-6 sm:p-7 transition-colors duration-150 hover:border-[var(--color-brand-cobalt)] hover:bg-white"
              >
                <div>
                  <div className="flex items-baseline justify-between gap-2 border-b border-[var(--color-border-hairline)] pb-3.5">
                    <span className="font-mono text-[13px] font-medium text-[var(--color-brand-cobalt)] tabular-nums">
                      {sprint.index}
                    </span>
                    <span className="font-mono text-[13px] font-semibold text-[var(--color-brand-navy)] tabular-nums">
                      {sprint.price}
                    </span>
                  </div>
                  <h3 className="mt-4 font-[var(--font-display)] text-[19.5px] font-bold text-[var(--color-brand-navy)] transition-colors group-hover:text-[var(--color-brand-cobalt)]">
                    {sprint.title}
                  </h3>
                  <p className="mt-2.5 text-[14.5px] leading-[1.6] text-[var(--color-ink-secondary)]">
                    {sprint.summary}
                  </p>
                </div>

                <div className="mt-6 flex items-center gap-1.5 text-[14px] font-semibold text-[var(--color-brand-cobalt)]">
                  <span>{sprint.ctaLabel}</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </div>
              </a>
            ))}
          </div>

          {/* Async & E-Residency Operating Note */}
          <div className="mt-10 rounded-[var(--radius-lg)] border border-[var(--color-border-hairline)] bg-[var(--color-canvas)] p-6 sm:p-7">
            <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
              <div className="flex items-start gap-2.5 text-[14px] text-[var(--color-ink-secondary)]">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-brand-cobalt)]" aria-hidden="true" />
                <span>
                  <strong className="font-semibold text-[var(--color-brand-navy)]">
                    6+ Hr EET Overlap:
                  </strong>{' '}
                  09:00–16:00 Tallinn weekday collaboration via Slack, Notion, and GitHub.
                </span>
              </div>
              <div className="flex items-start gap-2.5 text-[14px] text-[var(--color-ink-secondary)]">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-brand-cobalt)]" aria-hidden="true" />
                <span>
                  <strong className="font-semibold text-[var(--color-brand-navy)]">
                    Clean OÜ Invoicing:
                  </strong>{' '}
                  Standard commercial invoices compatible with Estonian OÜ bookkeeping.
                </span>
              </div>
              <div className="flex items-start gap-2.5 text-[14px] text-[var(--color-ink-secondary)]">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-brand-cobalt)]" aria-hidden="true" />
                <span>
                  <strong className="font-semibold text-[var(--color-brand-navy)]">
                    50/50 Escrow &amp; Full IP:
                  </strong>{' '}
                  Full source repository ownership transferred on staging approval.
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
