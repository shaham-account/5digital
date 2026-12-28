import { useMemo } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { usePageSeo } from '../hooks/usePageSeo';

interface SeoServicesPageProps {
  onNavigate: (href: string) => void;
  onScrollToAudit: () => void;
}

const SEO_PACKAGES = [
  {
    name: 'Basic Technical SEO Audit',
    price: '$99',
    priceNumeric: '99',
    turnaround: '3 Days',
    summary:
      'A focused technical SEO audit package diagnosing crawl errors, slow templates, and missing structured data.',
    deliverables: [
      'Full 30-page site crawl identifying broken links, redirect chains & indexation blocks',
      'Core Web Vitals & mobile speed bottleneck diagnosis',
      'Metadata, heading hierarchy (H1/H2) & JSON-LD schema audit',
      'Prioritized plain-English action roadmap for your team or our dev sprint',
    ],
  },
  {
    name: 'Small Business SEO Kickstart',
    price: '$199',
    priceNumeric: '199',
    turnaround: '5–7 Days',
    summary:
      'Hands-on on-page implementation fixing technical search foundations across your core revenue pages.',
    deliverables: [
      'Full on-page optimization for up to 8 core commercial pages',
      'Keyword-mapped Title tag, meta description, and H1/H2 rewrites',
      'Clean internal linking structure & semantic JSON-LD schema markup',
      'XML sitemap validation, robots.txt hygiene & Google Search Console setup',
    ],
    highlighted: true,
  },
  {
    name: 'Monthly Content & On-Page Growth Sprint',
    price: '$299/mo',
    priceNumeric: '299',
    turnaround: 'Cancel Anytime',
    summary:
      'A pragmatic monthly SEO starter package focused on commercial intent content and continuous technical hygiene.',
    deliverables: [
      '2 human-edited, keyword-mapped commercial articles per month',
      'Internal linking integration connecting articles to your service pages',
      'Monthly Search Console crawl, indexation & Core Web Vitals health check',
      'Zero long-term lock-in — pause or cancel cleanly any month',
    ],
  },
];

export function SeoServicesPage({
  onNavigate,
  onScrollToAudit,
}: SeoServicesPageProps) {
  const jsonLd = useMemo(
    () => ({
      '@context': 'https://schema.org',
      '@type': 'Service',
      name: 'Affordable SEO Services & Technical Audits for Small Businesses',
      serviceType: 'Search Engine Optimization (SEO)',
      provider: {
        '@type': 'Organization',
        name: '5Digital',
        url: 'https://5digital.net/',
      },
      areaServed: ['IE', 'NL', 'EE', 'EU'],
      description:
        'Practical technical SEO audits, on-page optimization, and local search foundations for growing businesses. Fixed-price SEO packages from $99 to $299.',
      offers: SEO_PACKAGES.map((pkg) => ({
        '@type': 'Offer',
        name: pkg.name,
        price: pkg.priceNumeric,
        priceCurrency: 'USD',
      })),
    }),
    []
  );

  usePageSeo({
    title: 'Affordable SEO Services & Technical Audits for Small Businesses | 5Digital',
    description:
      'Practical technical SEO audits, on-page optimization, and local search foundations for growing businesses. Fixed-price SEO packages from $99 to $299.',
    path: '/seo-services/',
    jsonLd,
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
            <span className="text-[var(--color-brand-navy)]">SEO Services</span>
          </div>

          <div className="mt-6 max-w-4xl">
            <p className="font-mono text-[13px] font-medium text-[var(--color-brand-cobalt)] tabular-nums">
              Affordable SEO Services for Small Business <span aria-hidden="true">·</span>{' '}
              $99–$299 Fixed Scopes
            </p>
            <h1 className="mt-4 font-[var(--font-display)] text-[clamp(2.15rem,4vw,3.45rem)] font-bold leading-[1.09] tracking-[-0.03em] text-[var(--color-brand-navy)]">
              Strategic SEO Foundations That Drive Qualified Organic Leads
            </h1>
            <p className="mt-5 max-w-[65ch] text-[16.5px] leading-[1.65] text-[var(--color-ink-secondary)]">
              No vague 12-month retainers or automated spam links. We fix technical crawl
              errors, optimize commercial landing pages, and build clean search visibility.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-5">
              <a
                href="#audit-form"
                onClick={(e) => {
                  e.preventDefault();
                  onScrollToAudit();
                }}
                className="inline-flex min-h-[48px] items-center justify-center rounded-[var(--radius-md)] bg-[var(--color-brand-cobalt)] px-6 py-3 text-[14.5px] font-semibold text-white transition-colors hover:bg-[var(--color-brand-hover)] whitespace-nowrap shrink-0"
              >
                Get Your Free 5-Point SEO Audit
              </a>
              <a
                href="/web-development/"
                onClick={(e) => handleLink(e, '/web-development/')}
                className="inline-flex min-h-[44px] items-center gap-1.5 text-[14.5px] font-medium text-[var(--color-brand-navy)] hover:text-[var(--color-brand-cobalt)] whitespace-nowrap shrink-0"
              >
                <span>Need a faster site first? See Web Dev</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 3 Fixed Packages */}
      <section className="py-16 lg:py-24">
        <div className="container-shell">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl">
              <p className="text-[13px] font-medium text-[var(--color-brand-cobalt)]">
                Transparent Deliverables
              </p>
              <h2 className="mt-2 font-[var(--font-display)] text-[clamp(1.75rem,3vw,2.4rem)] font-bold leading-[1.15] text-[var(--color-brand-navy)]">
                Fixed-Price Technical &amp; On-Page SEO Packages
              </h2>
            </div>
            <a
              href="/pricing/"
              onClick={(e) => handleLink(e, '/pricing/')}
              className="inline-flex items-center gap-1.5 text-[14px] font-medium text-[var(--color-brand-cobalt)] hover:text-[var(--color-brand-hover)] whitespace-nowrap shrink-0"
            >
              <span>Compare all agency sprints</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
            {SEO_PACKAGES.map((pkg) => (
              <article
                key={pkg.name}
                className={`flex flex-col justify-between rounded-[var(--radius-lg)] border bg-white p-6 sm:p-7 shadow-[var(--shadow-card)] ${
                  pkg.highlighted
                    ? 'border-[var(--color-brand-cobalt)]'
                    : 'border-[var(--color-border-hairline)]'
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
                  <h3 className="mt-5 font-[var(--font-display)] text-[19.5px] font-bold text-[var(--color-brand-navy)]">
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
                    Book {pkg.name}
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
