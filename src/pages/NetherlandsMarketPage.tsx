import { useMemo } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { usePageSeo } from '../hooks/usePageSeo';

interface NetherlandsMarketPageProps {
  onNavigate: (href: string) => void;
  onScrollToAudit: () => void;
}

const DUTCH_B2B_ADVANTAGES = [
  {
    index: '01.',
    title: 'Seamless English-First Communication in the Randstad',
    detail:
      'Built for international founders, product leads, and English-speaking teams across Amsterdam, Rotterdam, Utrecht, and Eindhoven—direct written specs with engineers and zero account-manager layers.',
  },
  {
    index: '02.',
    title: 'Escape €4,000+ Local Agency Retainers',
    detail:
      'Get affordable web design in Amsterdam and across the Netherlands through fixed-scope sprints starting at $149 (~€138), with clear deliverables and zero hourly drift.',
  },
  {
    index: '03.',
    title: '5–6 Hr CET/CEST Overlap & EU GDPR Hygiene',
    detail:
      'Collaborate live from 09:00 to 15:00 Amsterdam time on Slack and Google Meet, backed by EU-hosted n8n defaults, synthetic staging datasets, and GDPR-aware credential controls.',
  },
];

const POPULAR_DUTCH_SPRINTS = [
  {
    index: '01.',
    title: 'High-Speed Next.js & WordPress Websites',
    price: 'From $199 (~€185)',
    href: '/web-development/',
    summary:
      'As an English-speaking web development agency serving the Netherlands, we engineer mobile-first landing pages and complete SME websites targeting 95+ Google Lighthouse scores and <1.2s load speeds.',
    ctaLabel: 'Explore Web Development',
  },
  {
    index: '02.',
    title: 'n8n & OpenAI Business Workflow Automation',
    price: 'From $149 (~€138)',
    href: '/ai-automation/',
    summary:
      'Partner with a dedicated AI automation company for the Netherlands to deploy resilient n8n automation—syncing inbound leads, Stripe, Notion, Slack, HubSpot, and Xero without manual copy-pasting.',
    ctaLabel: 'Explore AI Automation',
  },
  {
    index: '03.',
    title: 'E-Commerce UGC Video Ad Editing',
    price: 'From $199 (~€185)',
    href: '/ugc-video-ads/',
    summary:
      'Direct-response vertical (9:16) and square (1:1) UGC video edits with structured opening hook variations and crisp English captions built for Dutch DTC and e-commerce paid social testing.',
    ctaLabel: 'Explore UGC Video Ads',
  },
];

const REMOTE_SAFEGUARDS = [
  {
    label: '50/50 Milestone Escrow Protection',
    detail:
      'Fund 50% at sprint kickoff after locking written acceptance criteria. The final 50% is released only after you inspect and verify the live staging build or workflow execution.',
  },
  {
    label: 'Mutual NDA Before Kickoff',
    detail:
      'Every Dutch startup and scale-up receives a signed Mutual Non-Disclosure Agreement prior to sharing repositories, CRM keys, or commercial ad creative.',
  },
  {
    label: 'Complete GitHub & Admin Credential Transfer',
    detail:
      'Upon final sign-off, 100% of custom source code, n8n JSON blueprints, domain settings, and cloud admin rights transfer cleanly into your company’s own accounts.',
  },
];

export function NetherlandsMarketPage({
  onNavigate,
  onScrollToAudit,
}: NetherlandsMarketPageProps) {
  const jsonLd = useMemo(
    () => ({
      '@context': 'https://schema.org',
      '@type': 'Service',
      name: 'Web Development, AI Automation & SaaS Sprints for the Netherlands',
      serviceType: 'Web Development, n8n Workflow Automation and UGC Video Ads',
      provider: {
        '@type': 'Organization',
        name: '5Digital',
        url: 'https://5digital.net/',
      },
      areaServed: 'Netherlands',
      description:
        'English-first web development, n8n workflow automation, and UGC video ad editing for Dutch startups and international SMEs in Amsterdam, Rotterdam, and Utrecht. From $199.',
      offers: [
        {
          '@type': 'Offer',
          name: 'High-Speed Next.js & WordPress Website Sprint',
          price: '199',
          priceCurrency: 'USD',
        },
        {
          '@type': 'Offer',
          name: 'n8n & OpenAI Workflow Automation Sprint',
          price: '149',
          priceCurrency: 'USD',
        },
        {
          '@type': 'Offer',
          name: 'E-Commerce UGC Video Ad Editing Sprint',
          price: '199',
          priceCurrency: 'USD',
        },
      ],
    }),
    []
  );

  usePageSeo({
    title: 'Web Development, AI Automation & SaaS Sprints | Netherlands | 5Digital',
    description:
      'English-first web development, n8n workflow automation, and UGC video ad editing for Dutch startups and international SMEs in Amsterdam, Rotterdam, and Utrecht. From $199.',
    path: '/netherlands/',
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
            <span className="text-[var(--color-brand-navy)]">Netherlands</span>
          </div>

          <div className="mt-6 max-w-4xl">
            <p className="font-mono text-[13px] font-medium text-[var(--color-brand-cobalt)] tabular-nums">
              Amsterdam · Rotterdam · Utrecht · Eindhoven{' '}
              <span aria-hidden="true">|</span> 5–6 Hr CET Overlap
            </p>

            <h1 className="mt-4 font-[var(--font-display)] text-[clamp(2.15rem,4vw,3.45rem)] font-bold leading-[1.09] tracking-[-0.03em] text-[var(--color-brand-navy)]">
              English-First Web Development &amp; AI Automation for Dutch Startups and
              SMEs
            </h1>

            <p className="mt-5 max-w-[65ch] text-[16.5px] leading-[1.65] text-[var(--color-ink-secondary)]">
              Fast, productized engineering sprints for international businesses in
              Amsterdam, Rotterdam, Utrecht, and Eindhoven—delivering agency-grade web
              builds, n8n workflows, and UGC ads under $500.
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
                Get a Free 24-Hr Website &amp; Automation Audit
              </a>

              <a
                href="/pricing/"
                onClick={(e) => handleLink(e, '/pricing/')}
                className="inline-flex min-h-[44px] items-center gap-1.5 text-[14.5px] font-medium text-[var(--color-brand-navy)] transition-colors hover:text-[var(--color-brand-cobalt)] whitespace-nowrap shrink-0"
              >
                <span>Compare fixed-price packages</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 2. WHY DUTCH INTERNATIONAL TEAMS CHOOSE 5DIGITAL */}
      <section className="py-16 lg:py-24">
        <div className="container-shell">
          <div className="max-w-2xl">
            <p className="text-[13px] font-medium text-[var(--color-brand-cobalt)]">
              Randstad &amp; International B2B Fit
            </p>
            <h2 className="mt-2 font-[var(--font-display)] text-[clamp(1.75rem,3vw,2.4rem)] font-bold leading-[1.15] text-[var(--color-brand-navy)]">
              Built for Fast-Moving Dutch Businesses
            </h2>
            <p className="mt-3 text-[15.5px] leading-[1.65] text-[var(--color-ink-secondary)]">
              Dutch tech teams value directness, predictable fixed budgets, and rapid
              execution. Our remote sprint model removes agency bureaucracy while keeping
              engineering quality high.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
            {DUTCH_B2B_ADVANTAGES.map((item) => (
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

      {/* 3. MOST REQUESTED SERVICES IN THE NETHERLANDS */}
      <section className="border-t border-[var(--color-border-hairline)] bg-white py-16 lg:py-24">
        <div className="container-shell">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl">
              <p className="text-[13px] font-medium text-[var(--color-brand-cobalt)]">
                n8n Automation &amp; Web Sprints
              </p>
              <h2 className="mt-2 font-[var(--font-display)] text-[clamp(1.75rem,3vw,2.4rem)] font-bold leading-[1.15] text-[var(--color-brand-navy)]">
                Popular Sprints for Dutch Companies
              </h2>
            </div>
            <a
              href="/pricing/"
              onClick={(e) => handleLink(e, '/pricing/')}
              className="inline-flex items-center gap-1.5 text-[14px] font-medium text-[var(--color-brand-cobalt)] hover:text-[var(--color-brand-hover)] whitespace-nowrap shrink-0"
            >
              <span>View full pricing matrix</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
            {POPULAR_DUTCH_SPRINTS.map((sprint) => (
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

      {/* 4. TRANSPARENT REMOTE OPERATIONS */}
      <section className="border-t border-[var(--color-border-hairline)] bg-[var(--color-canvas)] py-16 lg:py-24">
        <div className="container-shell">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-5">
              <p className="text-[13px] font-medium text-[var(--color-brand-cobalt)]">
                Transparent Remote Operations
              </p>
              <h2 className="mt-2 font-[var(--font-display)] text-[clamp(1.75rem,3vw,2.3rem)] font-bold leading-[1.15] text-[var(--color-brand-navy)]">
                Milestone Protection &amp; 100% IP Ownership
              </h2>
              <p className="mt-3.5 text-[15px] leading-[1.65] text-[var(--color-ink-secondary)]">
                Every sprint for Dutch clients is governed by clear written acceptance
                criteria, EU-conscious data hygiene, and clean ownership handover from day
                one.
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-5">
                <a
                  href="/process/"
                  onClick={(e) => handleLink(e, '/process/')}
                  className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-[var(--color-brand-cobalt)] hover:text-[var(--color-brand-hover)]"
                >
                  <span>Read our full remote process</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="divide-y divide-[var(--color-border-hairline)] rounded-[var(--radius-lg)] border border-[var(--color-border-hairline)] bg-white">
                {REMOTE_SAFEGUARDS.map((item) => (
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
