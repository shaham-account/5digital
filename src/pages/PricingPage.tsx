import { useMemo, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { FaqAccordion, type FaqItem } from '../components/FaqAccordion';
import { usePageSeo } from '../hooks/usePageSeo';

interface PricingPageProps {
  onNavigate: (href: string) => void;
  onScrollToAudit: () => void;
}

type FilterCategory = 'All Services' | 'Web Dev' | 'AI & Automation' | 'SEO & MVP';

interface PricingPackageRow {
  name: string;
  category: Exclude<FilterCategory, 'All Services'>;
  price: string;
  priceNumeric: string;
  turnaround: string;
  href: string;
  deliverables: string;
  outOfScope: string;
}

const FILTER_TABS: FilterCategory[] = [
  'All Services',
  'Web Dev',
  'AI & Automation',
  'SEO & MVP',
];

const PRICING_PACKAGES: PricingPackageRow[] = [
  {
    name: 'Landing Page Sprint',
    category: 'Web Dev',
    price: '$199',
    priceNumeric: '199',
    turnaround: '4–6 Days',
    href: '/web-development/',
    deliverables:
      '1 high-converting responsive page, copy formatting, spam-protected CTA form, technical SEO basics & GA4 setup.',
    outOfScope: 'Domain/hosting purchase, original copywriting from scratch, multi-page CMS.',
  },
  {
    name: 'Complete SME Website',
    category: 'Web Dev',
    price: '$399',
    priceNumeric: '399',
    turnaround: '8–12 Days',
    href: '/web-development/',
    deliverables:
      'Up to 5 custom pages (Home, About, Services, Blog, Contact), WordPress or Next.js stack, 95+ Lighthouse optimization & 14-day warranty.',
    outOfScope: 'Domain/hosting purchase, long-form content writing, multi-vendor e-commerce.',
  },
  {
    name: 'AI Support Bot',
    category: 'AI & Automation',
    price: '$249',
    priceNumeric: '249',
    turnaround: '3–5 Days',
    href: '/ai-automation/',
    deliverables:
      'Grounded AI chatbot trained strictly on up to 50 client PDFs/URLs, website widget embed, fallback rules & human escalation.',
    outOfScope: 'Ongoing LLM API token billing (client pays provider directly), custom voice telephony.',
  },
  {
    name: 'n8n Workflow Automation',
    category: 'AI & Automation',
    price: '$349',
    priceNumeric: '349',
    turnaround: '5–7 Days',
    href: '/ai-automation/',
    deliverables:
      'Up to 3 connected SaaS/CRM apps, webhook triggers, AI enrichment node, error alerts, JSON backup & Loom handover docs.',
    outOfScope: 'n8n Cloud / VPS server hosting fees, third-party SaaS seat licenses.',
  },
  {
    name: 'Technical SEO Kickstart',
    category: 'SEO & MVP',
    price: '$149',
    priceNumeric: '149',
    turnaround: '5–8 Days',
    href: '/seo-services/',
    deliverables:
      'Crawl & indexation fixes, Core Web Vitals remediation, JSON-LD schema markup, metadata rewrite & Search Console setup.',
    outOfScope: 'Paid backlink outreach campaigns, ongoing monthly blog article writing.',
  },
  {
    name: 'SaaS MVP Prototype',
    category: 'SEO & MVP',
    price: '$449',
    priceNumeric: '449',
    turnaround: '10–14 Days',
    href: '/saas-mvp-development/',
    deliverables:
      'Functional Next.js + Supabase/Firebase micro-SaaS with auth, 1 core utility/API integration, Stripe checkout & GitHub handover.',
    outOfScope: 'Multi-tenant enterprise RBAC suites, native iOS/Android mobile apps, SOC2 audits.',
  },
];

const PRICING_FAQS: FaqItem[] = [
  {
    question: 'Why are your prices under $500?',
    answer:
      'We combine three structural advantages: we operate remotely from Pakistan without Western European office real-estate overhead, we eliminate account-manager layers so you work directly with engineers, and we productize repeatable sprint scopes instead of billing open-ended hourly discovery.',
  },
  {
    question: 'How do milestone payments work?',
    answer:
      'Every sprint uses a 50/50 milestone escrow structure. You fund 50% at kickoff after approving the written fixed scope and Mutual NDA. The remaining 50% is released only after you review the working build on staging, complete up to two revision rounds, and confirm handover.',
  },
  {
    question: 'What happens if I need custom features beyond the fixed scope?',
    answer:
      'We never ambush clients with surprise hourly overages. If you want extra pages, additional n8n app integrations, or a second SaaS module, we price that add-on transparently as a separate fixed-price mini-sprint before doing the work—or hand over the clean codebase so your internal team can extend it anytime.',
  },
];

export function PricingPage({ onNavigate, onScrollToAudit }: PricingPageProps) {
  const [activeFilter, setActiveFilter] = useState<FilterCategory>('All Services');

  const filteredPackages = useMemo(() => {
    if (activeFilter === 'All Services') return PRICING_PACKAGES;
    return PRICING_PACKAGES.filter((pkg) => pkg.category === activeFilter);
  }, [activeFilter]);

  const jsonLd = useMemo(
    () => ({
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'OfferCatalog',
          name: '5Digital Fixed-Price Digital Sprints',
          url: 'https://5digital.net/pricing/',
          itemListElement: PRICING_PACKAGES.map((pkg) => ({
            '@type': 'Offer',
            name: pkg.name,
            price: pkg.priceNumeric,
            priceCurrency: 'USD',
            description: pkg.deliverables,
          })),
        },
        {
          '@type': 'FAQPage',
          mainEntity: PRICING_FAQS.map((faq) => ({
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
    title: 'Transparent Fixed-Price Packages | Web, AI & SEO | 5Digital',
    description:
      'Compare fixed-price digital sprints under $500. Clear deliverables, exact turnaround times, and zero hidden retainers for web development, n8n automation, and SEO.',
    path: '/pricing/',
    jsonLd,
  });

  const handleLink = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    onNavigate(href);
  };

  return (
    <>
      {/* Header & Interactive Filter Controls */}
      <section className="border-b border-[var(--color-border-hairline)] bg-white">
        <div className="container-shell py-14 lg:py-20">
          <div className="max-w-3xl">
            <p className="font-mono text-[13px] font-medium text-[var(--color-brand-cobalt)] tabular-nums">
              Productized Fixed Sprints <span aria-hidden="true">·</span> 50/50 Milestone
              Escrow <span aria-hidden="true">·</span> 100% IP Ownership
            </p>
            <h1 className="mt-4 font-[var(--font-display)] text-[clamp(2.15rem,4vw,3.4rem)] font-bold leading-[1.09] tracking-[-0.03em] text-[var(--color-brand-navy)]">
              Transparent, Productized Pricing. Zero Retainer Lock-In.
            </h1>
            <p className="mt-5 max-w-[64ch] text-[16px] leading-[1.65] text-[var(--color-ink-secondary)]">
              Compare every fixed-scope web development, n8n workflow automation, SEO, and
              SaaS prototype package below—including explicit out-of-scope boundaries before
              you spend a dollar.
            </p>
          </div>

          {/* Interactive Filter Tabs */}
          <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div
              role="tablist"
              aria-label="Filter pricing packages by category"
              className="inline-flex flex-wrap items-center gap-1 rounded-[var(--radius-md)] border border-[var(--color-border-hairline)] bg-[var(--color-canvas)] p-1"
            >
              {FILTER_TABS.map((tab) => {
                const isActive = activeFilter === tab;
                return (
                  <button
                    key={tab}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveFilter(tab)}
                    className={`min-h-[40px] rounded-[6px] px-4 py-2 text-[13.5px] font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                      isActive
                        ? 'bg-white text-[var(--color-brand-navy)] shadow-[var(--shadow-card)]'
                        : 'text-[var(--color-ink-muted)] hover:text-[var(--color-brand-navy)]'
                    }`}
                  >
                    {tab}
                  </button>
                );
              })}
            </div>

            <p className="font-mono text-[12.5px] text-[var(--color-ink-muted)] tabular-nums">
              Showing {filteredPackages.length} of {PRICING_PACKAGES.length} fixed packages
            </p>
          </div>

          {/* Full 6-Package Comparison Table */}
          <div className="mt-6 overflow-x-auto rounded-[var(--radius-lg)] border border-[var(--color-border-hairline)]">
            <table className="w-full min-w-[820px] border-collapse text-left">
              <thead>
                <tr className="border-b border-[var(--color-border-hairline)] bg-[var(--color-canvas)] text-[12.5px] font-semibold text-[var(--color-brand-navy)]">
                  <th scope="col" className="px-5 py-4">
                    Package
                  </th>
                  <th scope="col" className="px-5 py-4">
                    Price
                  </th>
                  <th scope="col" className="px-5 py-4">
                    Turnaround
                  </th>
                  <th scope="col" className="px-5 py-4">
                    Core Deliverables
                  </th>
                  <th scope="col" className="px-5 py-4">
                    Explicit Out-of-Scope
                  </th>
                  <th scope="col" className="px-5 py-4 text-right">
                    Action
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--color-border-hairline)] bg-white text-[14px]">
                {filteredPackages.map((pkg) => (
                  <tr
                    key={pkg.name}
                    className="align-top transition-colors hover:bg-[var(--color-canvas)]/60"
                  >
                    <th scope="row" className="px-5 py-5 font-normal">
                      <a
                        href={pkg.href}
                        onClick={(e) => handleLink(e, pkg.href)}
                        className="font-[var(--font-display)] text-[15.5px] font-bold text-[var(--color-brand-navy)] transition-colors hover:text-[var(--color-brand-cobalt)]"
                      >
                        {pkg.name}
                      </a>
                      <p className="mt-1 text-[12px] text-[var(--color-ink-muted)]">
                        {pkg.category}
                      </p>
                    </th>
                    <td className="px-5 py-5 font-mono text-[16px] font-bold text-[var(--color-brand-navy)] tabular-nums whitespace-nowrap">
                      {pkg.price}
                    </td>
                    <td className="px-5 py-5 font-mono text-[13px] text-[var(--color-ink-secondary)] tabular-nums whitespace-nowrap">
                      {pkg.turnaround}
                    </td>
                    <td className="max-w-[290px] px-5 py-5 leading-[1.6] text-[var(--color-ink-secondary)]">
                      {pkg.deliverables}
                    </td>
                    <td className="max-w-[240px] px-5 py-5 text-[13px] leading-[1.55] text-[var(--color-ink-muted)]">
                      {pkg.outOfScope}
                    </td>
                    <td className="px-5 py-5 text-right whitespace-nowrap">
                      <a
                        href="#audit-form"
                        onClick={(e) => {
                          e.preventDefault();
                          onScrollToAudit();
                        }}
                        className="inline-flex items-center gap-1 font-semibold text-[var(--color-brand-cobalt)] hover:text-[var(--color-brand-hover)]"
                      >
                        <span>Book sprint</span>
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Pricing FAQ Block */}
      <section className="py-16 lg:py-24">
        <div className="container-shell max-w-4xl">
          <p className="text-[13px] font-medium text-[var(--color-brand-cobalt)]">
            Pricing &amp; Scope FAQ
          </p>
          <h2 className="mt-2 font-[var(--font-display)] text-[clamp(1.75rem,3vw,2.3rem)] font-bold leading-[1.15] text-[var(--color-brand-navy)]">
            Common Questions Before Booking a Sprint
          </h2>

          <div className="mt-8">
            <FaqAccordion items={PRICING_FAQS} />
          </div>
        </div>
      </section>
    </>
  );
}
