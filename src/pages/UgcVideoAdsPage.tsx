import { useMemo } from 'react';
import { ArrowRight, Check, Info } from 'lucide-react';
import { usePageSeo } from '../hooks/usePageSeo';

interface UgcVideoAdsPageProps {
  onNavigate: (href: string) => void;
  onScrollToAudit: () => void;
}

const UGC_PACKAGES = [
  {
    name: 'E-Commerce UGC Starter Pack',
    price: '$99',
    priceNumeric: '99',
    turnaround: '3 Days',
    summary:
      'Focused UGC video ad editing services built to launch fresh TikTok, Reels, and Meta tests quickly.',
    deliverables: [
      '3 edited vertical videos (9:16, 15–30s each) paced for native feed retention',
      'Dynamic, high-legibility retention captions styled for muted mobile viewing',
      'Clean audio balancing, royalty-free sound effects & music bed',
      '2 distinct 3-second opening hook variations per video for A/B testing',
    ],
    highlighted: false,
  },
  {
    name: 'Performance Creative Testing Bundle',
    price: '$249',
    priceNumeric: '249',
    turnaround: '5–6 Days',
    summary:
      'Modular UGC ads for ecommerce brands scaling Meta and TikTok ad spend with structured creative iteration.',
    deliverables: [
      '8 edited ad variations built specifically for Meta & TikTok split-testing',
      'Custom product B-roll overlays, visual callouts & benefit supers',
      'Clear direct-response call-to-action end cards tailored to your offer',
      'Delivered in ready-to-upload MP4 formats with full perpetual usage rights',
    ],
    highlighted: true,
  },
];

export function UgcVideoAdsPage({
  onNavigate,
  onScrollToAudit,
}: UgcVideoAdsPageProps) {
  const jsonLd = useMemo(
    () => ({
      '@context': 'https://schema.org',
      '@type': 'Service',
      name: 'High-Converting UGC Video Ad Editing for E-Commerce',
      serviceType: 'Social Media Video Ad Editing',
      provider: {
        '@type': 'Organization',
        name: '5Digital',
        url: 'https://5digital.net/',
      },
      areaServed: ['IE', 'NL', 'EE', 'EU'],
      description:
        'Scroll-stopping TikTok, Instagram Reels, and Meta UGC video ad editing for e-commerce brands. Hook variations and captions starting at $99.',
      offers: UGC_PACKAGES.map((pkg) => ({
        '@type': 'Offer',
        name: pkg.name,
        price: pkg.priceNumeric,
        priceCurrency: 'USD',
      })),
    }),
    []
  );

  usePageSeo({
    title: 'High-Converting UGC Video Ad Editing for E-Commerce | 5Digital',
    description:
      'Scroll-stopping TikTok, Instagram Reels, and Meta UGC video ad editing for e-commerce brands. Hook variations and captions starting at $99.',
    path: '/ugc-video-ads/',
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
            <span className="text-[var(--color-brand-navy)]">UGC Video Ads</span>
          </div>

          <div className="mt-6 max-w-4xl">
            <p className="font-mono text-[13px] font-medium text-[var(--color-brand-cobalt)] tabular-nums">
              Social Media Video Ad Editing <span aria-hidden="true">·</span> TikTok,
              Reels &amp; Meta <span aria-hidden="true">·</span> From $99
            </p>
            <h1 className="mt-4 font-[var(--font-display)] text-[clamp(2.15rem,4vw,3.45rem)] font-bold leading-[1.09] tracking-[-0.03em] text-[var(--color-brand-navy)]">
              Scroll-Stopping UGC Video Ad Editing Engineered for ROAS
            </h1>
            <p className="mt-5 max-w-[65ch] text-[16.5px] leading-[1.65] text-[var(--color-ink-secondary)]">
              Turn raw creator footage into fast-paced, native-feeling TikTok and Meta
              video ads with dynamic captions, strong 3-second hooks, and A/B test
              variations.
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
                Book a UGC Editing Sprint
              </a>
              <a
                href="/digital-marketing/"
                onClick={(e) => handleLink(e, '/digital-marketing/')}
                className="inline-flex min-h-[44px] items-center gap-1.5 text-[14.5px] font-medium text-[var(--color-brand-navy)] hover:text-[var(--color-brand-cobalt)] whitespace-nowrap shrink-0"
              >
                <span>Pair with Lead Capture Funnels</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 2 Fixed Packages + Footage Clarification */}
      <section className="py-16 lg:py-24">
        <div className="container-shell">
          <div className="max-w-2xl">
            <p className="text-[13px] font-medium text-[var(--color-brand-cobalt)]">
              Direct-Response Post-Production
            </p>
            <h2 className="mt-2 font-[var(--font-display)] text-[clamp(1.75rem,3vw,2.4rem)] font-bold leading-[1.15] text-[var(--color-brand-navy)]">
              Fixed-Price UGC Video Ad Editing Packages
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-2">
            {UGC_PACKAGES.map((pkg) => (
              <article
                key={pkg.name}
                className={`flex flex-col justify-between rounded-[var(--radius-lg)] border bg-white p-7 sm:p-8 shadow-[var(--shadow-card)] ${
                  pkg.highlighted
                    ? 'border-[var(--color-brand-cobalt)]'
                    : 'border-[var(--color-border-hairline)]'
                }`}
              >
                <div>
                  <div className="flex items-baseline justify-between gap-4 border-b border-[var(--color-border-hairline)] pb-4">
                    <span className="font-mono text-[13px] font-medium text-[var(--color-brand-cobalt)] tabular-nums">
                      {pkg.turnaround}
                    </span>
                    <span className="font-mono text-[28px] font-bold text-[var(--color-brand-navy)] tabular-nums">
                      {pkg.price}
                    </span>
                  </div>
                  <h3 className="mt-5 font-[var(--font-display)] text-[22px] font-bold text-[var(--color-brand-navy)]">
                    {pkg.name}
                  </h3>
                  <p className="mt-2.5 text-[14.5px] leading-[1.65] text-[var(--color-ink-secondary)]">
                    {pkg.summary}
                  </p>
                  <ul className="mt-6 space-y-3">
                    {pkg.deliverables.map((item) => (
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
                      pkg.highlighted
                        ? 'bg-[var(--color-brand-cobalt)] text-white hover:bg-[var(--color-brand-hover)]'
                        : 'border border-[var(--color-border-strong)] bg-white text-[var(--color-brand-navy)] hover:border-[var(--color-brand-navy)]'
                    }`}
                  >
                    Order {pkg.name} ({pkg.price})
                  </a>
                </div>
              </article>
            ))}
          </div>

          {/* Explicit Footage & Post-Production Scope Note */}
          <div className="mt-8 rounded-[var(--radius-lg)] border border-[var(--color-border-hairline)] bg-white p-6">
            <div className="flex items-start gap-3">
              <Info
                className="mt-0.5 h-5 w-5 shrink-0 text-[var(--color-brand-navy)]"
                aria-hidden="true"
              />
              <div>
                <h3 className="font-[var(--font-display)] text-[15px] font-semibold text-[var(--color-brand-navy)]">
                  Scope Note: Editing &amp; Post-Production Service
                </h3>
                <p className="mt-1 text-[14px] leading-[1.6] text-[var(--color-ink-secondary)]">
                  To keep turnaround within 3–6 days and pricing under $250, the client
                  supplies raw creator clips, founder talking-head recordings, or product
                  demo footage via Google Drive/Frame.io. Our team handles hook
                  structuring, pacing, retention captions, sound design, and split-test
                  exports.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
