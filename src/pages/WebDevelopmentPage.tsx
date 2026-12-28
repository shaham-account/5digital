import { useMemo } from 'react';
import { ArrowRight, Check, Info } from 'lucide-react';
import { FaqAccordion, type FaqItem } from '../components/FaqAccordion';
import { usePageSeo } from '../hooks/usePageSeo';

interface WebDevelopmentPageProps {
  onNavigate: (href: string) => void;
  onScrollToAudit: () => void;
}

const PERFORMANCE_BENCHMARKS = [
  {
    metric: '95+ Google Lighthouse Score',
    note: 'Clean semantic markup, zero bloated theme builders',
  },
  {
    metric: '<1.2s Load Target',
    note: 'Compressed assets, strict font loading & minimal JS',
  },
  {
    metric: '100% Code & Domain Ownership',
    note: 'Full Git/WP admin handover on your own hosting',
  },
];

const SPRINT_DELIVERABLES = [
  {
    index: '01.',
    title: 'Mobile-First Responsive UI',
    detail:
      'Engineered across 360px mobile screens through 1440px+ desktop monitors with crisp typographic hierarchy and >=44px tap targets.',
  },
  {
    index: '02.',
    title: 'Technical On-Page SEO & Schema',
    detail:
      'Single H1 hierarchy, clean meta tags, OpenGraph cards, XML sitemap configuration, and valid JSON-LD structured data.',
  },
  {
    index: '03.',
    title: 'Google Analytics 4 & Search Console Setup',
    detail:
      'Clean GA4 property wiring, key conversion event tracking, and Google Search Console domain verification ready at launch.',
  },
  {
    index: '04.',
    title: 'High-Speed Asset Optimization',
    detail:
      'Next-gen WebP/AVIF media compression, responsive image sizing, lazy loading below the fold, and zero render-blocking scripts.',
  },
  {
    index: '05.',
    title: 'Spam-Protected Lead Forms',
    detail:
      'Validated inquiry and audit forms with honeypot/Turnstile spam protection, instant email delivery, and optional n8n webhook routing.',
  },
  {
    index: '06.',
    title: '14-Day Post-Launch Bug Warranty',
    detail:
      'Two full weeks of priority post-launch coverage for layout edge cases, DNS/SSL propagation checks, or form delivery fixes.',
  },
];

const WEB_PACKAGES = [
  {
    name: 'Landing Page Sprint',
    price: '$199',
    turnaround: '4–6 Days',
    summary:
      'High converting landing page development built for paid search campaigns, product launches, or lead magnets.',
    deliverables: [
      '1 high-converting responsive page (up to 6 structured sections)',
      'Clean copy formatting, visual hierarchy & trust signal layout',
      'CTA & spam-protected lead form integration (email or webhook)',
      'Technical on-page SEO basics, GA4 wiring & 14-day bug warranty',
    ],
  },
  {
    name: 'Complete SME Website',
    price: '$399',
    turnaround: '8–12 Days',
    summary:
      'Full small business website engineered on WordPress or Next.js for European startups and growing B2B companies.',
    deliverables: [
      'Up to 5 custom pages (Home, About, Services, Blog, Contact)',
      'Your choice of clean WordPress or Next.js + Tailwind stack',
      'Full Lighthouse speed optimization, schema & Search Console setup',
      'Staging review, 2 revision rounds & 100% credential handover',
    ],
    highlighted: true,
  },
  {
    name: 'Website Redesign & Speed Overhaul',
    price: '$449',
    turnaround: '7–10 Days',
    summary:
      'Complete UI modernization of an existing slow website while safeguarding your hard-earned search rankings.',
    deliverables: [
      'Full front-end modernization & Core Web Vitals speed overhaul',
      'Exact SEO URL preservation and 301 redirect mapping',
      'Removal of heavy legacy plugins and render-blocking assets',
      'Zero-downtime DNS cutover checklist & 14-day post-launch warranty',
    ],
  },
];

const OUT_OF_SCOPE_ITEMS = [
  'Domain registration & hosting purchase (always purchased directly in your company name so you retain permanent billing control).',
  'Original long-form copywriting from scratch (we refine, structure, and format your existing draft or brief into conversion-ready web copy).',
  'Complex multi-vendor e-commerce marketplaces or custom ERP checkout engines (scoped separately as a SaaS MVP sprint).',
];

const WEB_FAQS: FaqItem[] = [
  {
    question: 'Do we own the domain, hosting, and source code after launch?',
    answer:
      'Yes—100%. You register the domain and hosting under your own company account, and we hand over the complete Git repository (for Next.js) or full administrator access and clean backup archive (for WordPress) upon final milestone release.',
  },
  {
    question: 'How do you preserve our existing SEO rankings during a website redesign?',
    answer:
      'Before migrating a single page, we crawl and map every existing indexed URL, canonical tag, meta title, and inbound backlink. Any changed paths receive exact 301 redirects so search equity transfers cleanly without traffic drops.',
  },
  {
    question: 'How many revisions are included in a fixed-price web sprint?',
    answer:
      'Every website sprint includes a live staging review and 2 focused revision rounds prior to launch so you can refine layout spacing, headlines, and responsive breakpoints without extra hourly invoices.',
  },
  {
    question: 'Can you connect our new website forms directly to our CRM or n8n?',
    answer:
      'Yes. Every website includes clean webhook-ready lead forms out of the box, and you can pair your build with our AI & n8n automation sprints to enrich leads and push them straight into HubSpot, Pipedrive, or Slack.',
  },
];

export function WebDevelopmentPage({
  onNavigate,
  onScrollToAudit,
}: WebDevelopmentPageProps) {
  const jsonLd = useMemo(
    () => ({
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'Service',
          name: 'Affordable Web Development Services',
          serviceType: 'Web Development',
          provider: {
            '@type': 'Organization',
            name: '5Digital',
            url: 'https://5digital.net/',
          },
          areaServed: ['IE', 'NL', 'EE', 'EU'],
          description:
            'Fast, responsive business websites and high-converting landing pages built on WordPress and Next.js. Fixed packages from $199 to $499.',
          offers: [
            {
              '@type': 'Offer',
              name: 'Landing Page Sprint',
              price: '199',
              priceCurrency: 'USD',
            },
            {
              '@type': 'Offer',
              name: 'Complete SME Website',
              price: '399',
              priceCurrency: 'USD',
            },
            {
              '@type': 'Offer',
              name: 'Website Redesign & Speed Overhaul',
              price: '449',
              priceCurrency: 'USD',
            },
          ],
        },
        {
          '@type': 'FAQPage',
          mainEntity: WEB_FAQS.map((faq) => ({
            '@type': 'Question',
            name: faq.question,
            acceptedAnswer: {
              '@type': 'Answer',
              text: faq.answer,
            },
          })),
        },
      ],
    }),
    []
  );

  usePageSeo({
    title: 'Affordable Web Development Services for Growing Companies | 5Digital',
    description:
      'Fast, responsive business websites and high-converting landing pages built on WordPress and Next.js. Fixed packages from $199 to $499.',
    path: '/web-development/',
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
            <span className="text-[var(--color-brand-navy)]">Web Development</span>
          </div>

          <div className="mt-6 max-w-4xl">
            <p className="font-mono text-[13px] font-medium text-[var(--color-brand-cobalt)] tabular-nums">
              Affordable Website Development Services <span aria-hidden="true">·</span>{' '}
              WordPress &amp; Next.js <span aria-hidden="true">·</span> $199–$449 Fixed
            </p>

            <h1 className="mt-4 font-[var(--font-display)] text-[clamp(2.15rem,4vw,3.45rem)] font-bold leading-[1.09] tracking-[-0.03em] text-[var(--color-brand-navy)]">
              High-Performance Business Websites Built for Conversions
            </h1>

            <p className="mt-5 max-w-[65ch] text-[16.5px] leading-[1.65] text-[var(--color-ink-secondary)]">
              Clean, lightweight, mobile-first websites engineered to turn European and
              international visitors into qualified leads. No bloated templates. No
              recurring agency lock-in.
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
                Claim Free 24-Hr Website Audit
              </a>

              <a
                href="/ai-automation/"
                onClick={(e) => handleLink(e, '/ai-automation/')}
                className="inline-flex min-h-[44px] items-center gap-1.5 text-[14.5px] font-medium text-[var(--color-brand-navy)] transition-colors hover:text-[var(--color-brand-cobalt)] whitespace-nowrap shrink-0"
              >
                <span>Pair with n8n lead automation</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Performance Benchmarks Strip */}
          <div className="mt-12 grid grid-cols-1 divide-y divide-[var(--color-border-hairline)] border-t border-[var(--color-border-hairline)] pt-7 md:grid-cols-3 md:divide-x md:divide-y-0">
            {PERFORMANCE_BENCHMARKS.map((item, idx) => (
              <div
                key={item.metric}
                className={`py-3 md:py-0 ${idx > 0 ? 'md:pl-7' : ''} ${
                  idx < PERFORMANCE_BENCHMARKS.length - 1 ? 'md:pr-7' : ''
                }`}
              >
                <p className="font-[var(--font-display)] text-[16px] font-bold text-[var(--color-brand-navy)] tabular-nums">
                  {item.metric}
                </p>
                <p className="mt-1 text-[13.5px] text-[var(--color-ink-muted)]">
                  {item.note}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 2. DELIVERABLES CHECKLIST */}
      <section className="py-16 lg:py-24">
        <div className="container-shell">
          <div className="max-w-2xl">
            <p className="text-[13px] font-medium text-[var(--color-brand-cobalt)]">
              Small Business Web Development Standards
            </p>
            <h2 className="mt-2 font-[var(--font-display)] text-[clamp(1.75rem,3vw,2.4rem)] font-bold leading-[1.15] text-[var(--color-brand-navy)]">
              Included in Every Website Sprint
            </h2>
            <p className="mt-3 text-[15.5px] leading-[1.6] text-[var(--color-ink-secondary)]">
              As a focused small business web development company, we ship production
              fundamentals on every single build—never hidden as expensive add-ons.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {SPRINT_DELIVERABLES.map((item) => (
              <div
                key={item.title}
                className="rounded-[var(--radius-lg)] border border-[var(--color-border-hairline)] bg-white p-6"
              >
                <span className="font-mono text-[12.5px] font-medium text-[var(--color-brand-cobalt)] tabular-nums">
                  {item.index}
                </span>
                <h3 className="mt-2.5 font-[var(--font-display)] text-[17px] font-semibold text-[var(--color-brand-navy)]">
                  {item.title}
                </h3>
                <p className="mt-2 text-[14px] leading-[1.6] text-[var(--color-ink-secondary)]">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. PRODUCTIZED WEB PACKAGES */}
      <section className="border-t border-[var(--color-border-hairline)] bg-white py-16 lg:py-24">
        <div className="container-shell">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl">
              <p className="text-[13px] font-medium text-[var(--color-brand-cobalt)]">
                Fixed-Price Packages
              </p>
              <h2 className="mt-2 font-[var(--font-display)] text-[clamp(1.75rem,3vw,2.4rem)] font-bold leading-[1.15] text-[var(--color-brand-navy)]">
                Fixed-Price Web Development Packages
              </h2>
            </div>
            <p className="text-[13.5px] text-[var(--color-ink-muted)]">
              50% kickoff deposit · 50% on staging sign-off
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
            {WEB_PACKAGES.map((pkg) => (
              <article
                key={pkg.name}
                className={`flex flex-col justify-between rounded-[var(--radius-lg)] border p-6 sm:p-7 ${
                  pkg.highlighted
                    ? 'border-[var(--color-brand-cobalt)] bg-white shadow-[var(--shadow-card)]'
                    : 'border-[var(--color-border-hairline)] bg-[var(--color-canvas)]'
                }`}
              >
                <div>
                  <div className="flex items-baseline justify-between gap-3 border-b border-[var(--color-border-hairline)] pb-4">
                    <span className="font-mono text-[12.5px] font-medium text-[var(--color-brand-cobalt)] tabular-nums">
                      {pkg.turnaround}
                    </span>
                    <span className="font-mono text-[24px] font-bold text-[var(--color-brand-navy)] tabular-nums">
                      {pkg.price}
                    </span>
                  </div>

                  <h3 className="mt-5 font-[var(--font-display)] text-[20px] font-bold text-[var(--color-brand-navy)]">
                    {pkg.name}
                  </h3>
                  <p className="mt-2 text-[14px] leading-[1.6] text-[var(--color-ink-secondary)]">
                    {pkg.summary}
                  </p>

                  <ul className="mt-5 space-y-2.5">
                    {pkg.deliverables.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-[13.5px] leading-[1.55] text-[var(--color-ink-secondary)]"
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

                <div className="mt-7 pt-4">
                  <a
                    href="#audit-form"
                    onClick={(e) => {
                      e.preventDefault();
                      onScrollToAudit();
                    }}
                    className={`flex min-h-[44px] w-full items-center justify-center rounded-[var(--radius-md)] px-4 py-2.5 text-[14px] font-semibold transition-colors ${
                      pkg.highlighted
                        ? 'bg-[var(--color-brand-cobalt)] text-white hover:bg-[var(--color-brand-hover)]'
                        : 'border border-[var(--color-border-strong)] bg-white text-[var(--color-brand-navy)] hover:border-[var(--color-brand-navy)]'
                    }`}
                  >
                    Start {pkg.name} ({pkg.price})
                  </a>
                </div>
              </article>
            ))}
          </div>

          {/* Explicit Out-of-Scope Box */}
          <div className="mt-8 rounded-[var(--radius-lg)] border border-[var(--color-border-hairline)] bg-[var(--color-canvas)] p-6">
            <div className="flex items-start gap-3">
              <Info
                className="mt-0.5 h-5 w-5 shrink-0 text-[var(--color-brand-navy)]"
                aria-hidden="true"
              />
              <div>
                <h3 className="font-[var(--font-display)] text-[15px] font-semibold text-[var(--color-brand-navy)]">
                  Clear Scope Boundaries (What Is Excluded)
                </h3>
                <p className="mt-1 text-[13.5px] text-[var(--color-ink-muted)]">
                  To keep pricing fixed and delivery predictable within 4–12 days, the
                  packages above exclude:
                </p>
                <ul className="mt-3 space-y-2 text-[14px] leading-[1.55] text-[var(--color-ink-secondary)]">
                  {OUT_OF_SCOPE_ITEMS.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--color-ink-muted)]"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. TECH STACK BREAKDOWN */}
      <section className="border-t border-[var(--color-border-hairline)] bg-[var(--color-canvas)] py-16 lg:py-24">
        <div className="container-shell">
          <div className="max-w-2xl">
            <p className="text-[13px] font-medium text-[var(--color-brand-cobalt)]">
              Stack Selection Guide
            </p>
            <h2 className="mt-2 font-[var(--font-display)] text-[clamp(1.75rem,3vw,2.4rem)] font-bold leading-[1.15] text-[var(--color-brand-navy)]">
              Modern, Maintainable Web Technologies
            </h2>
            <p className="mt-3 text-[15.5px] leading-[1.65] text-[var(--color-ink-secondary)]">
              We recommend the right stack for your team’s workflow—not whichever tool
              locks you into ongoing retainers.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-2">
            {/* WordPress Recommendation */}
            <article className="rounded-[var(--radius-lg)] border border-[var(--color-border-hairline)] bg-white p-6 sm:p-8">
              <p className="font-mono text-[12px] font-medium text-[var(--color-brand-cobalt)]">
                Option A · Editorial &amp; Marketing Teams
              </p>
              <h3 className="mt-2 font-[var(--font-display)] text-[22px] font-bold text-[var(--color-brand-navy)]">
                Custom WordPress (Lightweight Build)
              </h3>
              <p className="mt-3 text-[14.5px] leading-[1.65] text-[var(--color-ink-secondary)]">
                Best when non-technical marketing staff need to publish blog posts, edit
                case studies, or swap landing copy weekly. As a custom WordPress web
                developer, we avoid heavy multi-purpose themes and engineer lean block-based
                layouts that stay fast.
              </p>
              <ul className="mt-5 space-y-2.5 border-t border-[var(--color-border-hairline)] pt-5 text-[14px] text-[var(--color-ink-secondary)]">
                <li className="flex items-start gap-2.5">
                  <Check
                    className="mt-1 h-4 w-4 shrink-0 text-[var(--color-brand-cobalt)]"
                    aria-hidden="true"
                  />
                  <span>Intuitive visual editing for in-house marketing teams</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check
                    className="mt-1 h-4 w-4 shrink-0 text-[var(--color-brand-cobalt)]"
                    aria-hidden="true"
                  />
                  <span>Minimal plugin footprint with hardened caching &amp; SEO schema</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check
                    className="mt-1 h-4 w-4 shrink-0 text-[var(--color-brand-cobalt)]"
                    aria-hidden="true"
                  />
                  <span>Ideal for service SMEs, consultancies, and content-led SEO</span>
                </li>
              </ul>
            </article>

            {/* Next.js + Tailwind Recommendation */}
            <article className="rounded-[var(--radius-lg)] border border-[var(--color-border-hairline)] bg-white p-6 sm:p-8">
              <p className="font-mono text-[12px] font-medium text-[var(--color-brand-cobalt)]">
                Option B · Startups, SaaS &amp; Maximum Speed
              </p>
              <h3 className="mt-2 font-[var(--font-display)] text-[22px] font-bold text-[var(--color-brand-navy)]">
                Next.js &amp; Tailwind CSS
              </h3>
              <p className="mt-3 text-[14.5px] leading-[1.65] text-[var(--color-ink-secondary)]">
                Best when sub-second load performance, enterprise-grade static security, and
                zero plugin maintenance matter most. Deployed directly to Vercel or European
                edge hosting with clean TypeScript code your engineers can extend anytime.
              </p>
              <ul className="mt-5 space-y-2.5 border-t border-[var(--color-border-hairline)] pt-5 text-[14px] text-[var(--color-ink-secondary)]">
                <li className="flex items-start gap-2.5">
                  <Check
                    className="mt-1 h-4 w-4 shrink-0 text-[var(--color-brand-cobalt)]"
                    aria-hidden="true"
                  />
                  <span>Near-instant page loads &amp; 95+ Google Lighthouse scores</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check
                    className="mt-1 h-4 w-4 shrink-0 text-[var(--color-brand-cobalt)]"
                    aria-hidden="true"
                  />
                  <span>No database attack surface or weekly plugin security patches</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check
                    className="mt-1 h-4 w-4 shrink-0 text-[var(--color-brand-cobalt)]"
                    aria-hidden="true"
                  />
                  <span>Seamless integration with Supabase, Stripe &amp; n8n webhooks</span>
                </li>
              </ul>
            </article>
          </div>
        </div>
      </section>

      {/* 5. FAQ SECTION */}
      <section className="border-t border-[var(--color-border-hairline)] bg-white py-16 lg:py-24">
        <div className="container-shell max-w-4xl">
          <p className="text-[13px] font-medium text-[var(--color-brand-cobalt)]">
            Before You Book a Sprint
          </p>
          <h2 className="mt-2 font-[var(--font-display)] text-[clamp(1.75rem,3vw,2.3rem)] font-bold leading-[1.15] text-[var(--color-brand-navy)]">
            Frequently Asked Questions About Web Development
          </h2>

          <div className="mt-8">
            <FaqAccordion items={WEB_FAQS} />
          </div>
        </div>
      </section>
    </>
  );
}
