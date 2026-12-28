import { useMemo } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { usePageSeo } from '../hooks/usePageSeo';

interface IrelandMarketPageProps {
  onNavigate: (href: string) => void;
  onScrollToAudit: () => void;
}

const IRISH_ECONOMICS = [
  {
    index: '01.',
    title: 'Escape €3,500+ Local Agency Minimums',
    detail:
      'Replace bloated Dublin agency retainers with transparent, fixed-price sprints under $500 (~€460). You know the exact deliverables and budget before Day 1.',
  },
  {
    index: '02.',
    title: 'Seamless GMT / Irish Standard Time Overlap',
    detail:
      'Enjoy 4–5 hours of real-time weekday overlap (09:00–14:00 Dublin time) for live Slack updates, Zoom walkthroughs, and same-day staging feedback.',
  },
  {
    index: '03.',
    title: 'EU GDPR-Aware Handling & 100% IP Transfer',
    detail:
      'Staging builds use synthetic test data, production APIs default to EU hosting regions (including AWS Ireland / Frankfurt), and 100% of code transfers to your business.',
  },
];

const IRISH_TOP_SPRINTS = [
  {
    index: '01.',
    title: 'SME Website Modernization',
    price: 'From $199 (~€185)',
    href: '/web-development/',
    summary:
      'Fast, mobile-first web design for Dublin, Cork, and Galway service firms, consultancies, and B2B startups—engineered on WordPress or Next.js with 95+ Lighthouse targets.',
    ctaLabel: 'Explore Web Development',
  },
  {
    index: '02.',
    title: 'County & Local Google SEO Setup',
    price: 'From $149 (~€138)',
    href: '/seo-services/',
    summary:
      'Technical SEO services for small business Ireland teams: crawl cleanup, county & city service-page structure, LocalBusiness/Service JSON-LD schema, and Search Console verification.',
    ctaLabel: 'Explore SEO Services',
  },
  {
    index: '03.',
    title: 'Automated Quote & CRM Workflows',
    price: 'From $149 (~€138)',
    href: '/ai-automation/',
    summary:
      'Practical business automation in Ireland using self-hosted or cloud n8n—routing website quotes straight into HubSpot, Pipedrive, Xero, and Slack without manual data entry.',
    ctaLabel: 'Explore AI Automation',
  },
];

const BILLING_GUARANTEES = [
  {
    label: 'Euro & USD Friendly Invoicing',
    detail:
      'Pay cleanly via business card (Stripe) or international EUR/USD SEPA/Wise transfer with itemized VAT-ready commercial invoices for your Irish bookkeeper.',
  },
  {
    label: '50/50 Milestone Escrow Protection',
    detail:
      'Fund 50% at sprint kickoff to reserve your engineering slot; the remaining 50% is released only after you inspect and approve the working build on staging.',
  },
  {
    label: 'Mutual NDA Before Access',
    detail:
      'We sign a Mutual Non-Disclosure Agreement prior to reviewing your existing codebase, Google Search Console, or CRM pipelines.',
  },
];

export function IrelandMarketPage({
  onNavigate,
  onScrollToAudit,
}: IrelandMarketPageProps) {
  const jsonLd = useMemo(
    () => ({
      '@context': 'https://schema.org',
      '@type': 'Service',
      name: 'Web Development, SEO & AI Automation for Irish SMEs',
      serviceType: 'Web Development, SEO and AI Workflow Automation',
      provider: {
        '@type': 'Organization',
        name: '5Digital',
        url: 'https://5digital.net/',
      },
      areaServed: 'Ireland',
      description:
        'Fixed-price website design, n8n business automation, and local SEO services tailored for Irish small businesses and startups. Packages from $199 (€185).',
      offers: [
        {
          '@type': 'Offer',
          name: 'Landing Page & Web Sprint',
          price: '199',
          priceCurrency: 'USD',
        },
        {
          '@type': 'Offer',
          name: 'Technical & Local SEO Kickstart',
          price: '149',
          priceCurrency: 'USD',
        },
        {
          '@type': 'Offer',
          name: 'n8n Business Automation Sprint',
          price: '149',
          priceCurrency: 'USD',
        },
      ],
    }),
    []
  );

  usePageSeo({
    title: 'Web Development, SEO & AI Automation for Irish SMEs | 5Digital',
    description:
      'Fixed-price website design, n8n business automation, and local SEO services tailored for Irish small businesses and startups. Packages from $199 (€185).',
    path: '/ireland/',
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
            <span className="text-[var(--color-brand-navy)]">Ireland</span>
          </div>

          <div className="mt-6 max-w-4xl">
            <p className="font-mono text-[13px] font-medium text-[var(--color-brand-cobalt)] tabular-nums">
              Dublin · Cork · Galway · Nationwide <span aria-hidden="true">|</span>{' '}
              Packages from $199 (~€185)
            </p>

            <h1 className="mt-4 font-[var(--font-display)] text-[clamp(2.15rem,4vw,3.45rem)] font-bold leading-[1.09] tracking-[-0.03em] text-[var(--color-brand-navy)]">
              Agile Web Development &amp; AI Automation for Growing Irish Businesses
            </h1>

            <p className="mt-5 max-w-[65ch] text-[16.5px] leading-[1.65] text-[var(--color-ink-secondary)]">
              Agency-grade websites, local SEO foundations, and workflow automation for
              startups, consultants, and service firms in Dublin, Cork, Galway, and
              nationwide—without domestic agency retainers.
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
                Request a Free Audit for Your Irish Business
              </a>

              <a
                href="/pricing/"
                onClick={(e) => handleLink(e, '/pricing/')}
                className="inline-flex min-h-[44px] items-center gap-1.5 text-[14.5px] font-medium text-[var(--color-brand-navy)] transition-colors hover:text-[var(--color-brand-cobalt)] whitespace-nowrap shrink-0"
              >
                <span>Compare fixed-price sprints</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 2. WHY IRISH SMES PARTNER WITH 5DIGITAL */}
      <section className="py-16 lg:py-24">
        <div className="container-shell">
          <div className="max-w-2xl">
            <p className="text-[13px] font-medium text-[var(--color-brand-cobalt)]">
              Affordable Website Development Ireland
            </p>
            <h2 className="mt-2 font-[var(--font-display)] text-[clamp(1.75rem,3vw,2.4rem)] font-bold leading-[1.15] text-[var(--color-brand-navy)]">
              Built for Irish Small Business Economics
            </h2>
            <p className="mt-3 text-[15.5px] leading-[1.65] text-[var(--color-ink-secondary)]">
              Irish SMEs shouldn’t have to choose between overpriced local agencies and
              unpredictable freelance marketplaces. Our remote sprint model combines
              senior engineering standards with transparent sub-$500 pricing.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
            {IRISH_ECONOMICS.map((item) => (
              <article
                key={item.title}
                className="rounded-[var(--radius-lg)] border border-[var(--color-border-hairline)] bg-white p-6 sm:p-7"
              >
                <span className="font-mono text-[13px] font-medium text-[var(--color-brand-cobalt)] tabular-nums">
                  {item.index}
                </span>
                <h3 className="mt-3 font-[var(--font-display)] text-[19px] font-semibold text-[var(--color-brand-navy)]">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-[14.5px] leading-[1.65] text-[var(--color-ink-secondary)]">
                  {item.detail}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 3. TOP SERVICES FOR THE IRISH MARKET */}
      <section className="border-t border-[var(--color-border-hairline)] bg-white py-16 lg:py-24">
        <div className="container-shell">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl">
              <p className="text-[13px] font-medium text-[var(--color-brand-cobalt)]">
                Localized Conversion Pathways
              </p>
              <h2 className="mt-2 font-[var(--font-display)] text-[clamp(1.75rem,3vw,2.4rem)] font-bold leading-[1.15] text-[var(--color-brand-navy)]">
                Most Requested Sprints in Ireland
              </h2>
            </div>
            <a
              href="/pricing/"
              onClick={(e) => handleLink(e, '/pricing/')}
              className="inline-flex items-center gap-1.5 text-[14px] font-medium text-[var(--color-brand-cobalt)] hover:text-[var(--color-brand-hover)] whitespace-nowrap shrink-0"
            >
              <span>See full package table</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
            {IRISH_TOP_SPRINTS.map((sprint) => (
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
                  <h3 className="mt-4 font-[var(--font-display)] text-[20px] font-bold text-[var(--color-brand-navy)] transition-colors group-hover:text-[var(--color-brand-cobalt)]">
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
        </div>
      </section>

      {/* 4. TRANSPARENT INTERNATIONAL BILLING & PROCESS */}
      <section className="border-t border-[var(--color-border-hairline)] bg-[var(--color-canvas)] py-16 lg:py-24">
        <div className="container-shell">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-5">
              <p className="text-[13px] font-medium text-[var(--color-brand-cobalt)]">
                Cross-Border Confidence
              </p>
              <h2 className="mt-2 font-[var(--font-display)] text-[clamp(1.75rem,3vw,2.3rem)] font-bold leading-[1.15] text-[var(--color-brand-navy)]">
                Simple Invoicing &amp; Milestone Protection
              </h2>
              <p className="mt-3.5 text-[15px] leading-[1.65] text-[var(--color-ink-secondary)]">
                Working with a remote engineering team shouldn’t create accounting or
                compliance headaches for your Irish company.
              </p>
              <div className="mt-6">
                <a
                  href="/process/"
                  onClick={(e) => handleLink(e, '/process/')}
                  className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-[var(--color-brand-cobalt)] hover:text-[var(--color-brand-hover)]"
                >
                  <span>Inspect our full remote security protocol</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="divide-y divide-[var(--color-border-hairline)] rounded-[var(--radius-lg)] border border-[var(--color-border-hairline)] bg-white">
                {BILLING_GUARANTEES.map((item) => (
                  <div key={item.label} className="p-6">
                    <div className="flex items-start gap-3">
                      <Check
                        className="mt-1 h-4 w-4 shrink-0 text-[var(--color-brand-cobalt)]"
                        aria-hidden="true"
                      />
                      <div>
                        <h3 className="font-[var(--font-display)] text-[16px] font-semibold text-[var(--color-brand-navy)]">
                          {item.label}
                        </h3>
                        <p className="mt-1.5 text-[14px] leading-[1.6] text-[var(--color-ink-secondary)]">
                          {item.detail}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
