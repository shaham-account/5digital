import { useMemo, useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { FaqAccordion, type FaqItem } from '../components/FaqAccordion';
import { usePageSeo } from '../hooks/usePageSeo';

interface AiAutomationPageProps {
  onNavigate: (href: string) => void;
  onScrollToAudit: () => void;
}

interface WorkflowNodeInfo {
  id: string;
  step: string;
  title: string;
  subtitle: string;
  detail: string;
  sampleOutput: string;
}

const WORKFLOW_NODES: WorkflowNodeInfo[] = [
  {
    id: 'webhook',
    step: '01',
    title: 'Website Form / Webhook',
    subtitle: 'JSON POST Trigger',
    detail:
      'Captures inbound inquiries from your Next.js, WordPress, or Typeform lead capture forms instantly over HTTPS with signature verification and spam honeypot filtering.',
    sampleOutput: 'POST /webhook/inbound-lead → { email, companyUrl, inquiryGoal }',
  },
  {
    id: 'parser',
    step: '02',
    title: 'n8n Data Parser',
    subtitle: 'Normalize & Deduplicate',
    detail:
      'Cleans domain strings, strips disposable email domains, checks existing CRM records to prevent duplicates, and attaches deterministic retry/error branches.',
    sampleOutput: 'normalized_domain: "acme-logistics.nl" · duplicate_check: false',
  },
  {
    id: 'enrichment',
    step: '03',
    title: 'OpenAI Lead Enrichment',
    subtitle: 'Structured JSON Output',
    detail:
      'Summarizes company positioning, categorizes intent against your ICP rubric, and drafts a tailored first-reply brief using strict schema validation so outputs never break downstream apps.',
    sampleOutput: '{ segment: "EU Logistics SME", fit_score: "High", next_action: "Schedule Scope" }',
  },
  {
    id: 'crm',
    step: '04A',
    title: 'HubSpot / Pipedrive CRM',
    subtitle: 'Upsert Contact & Deal',
    detail:
      'Creates or updates the Company, Contact, and Deal record with enriched notes, source attribution, and an assigned owner—zero manual copy-pasting for your sales team.',
    sampleOutput: 'CRM Deal Created · Stage: Qualified Inbound · Owner Assigned',
  },
  {
    id: 'alert',
    step: '04B',
    title: 'Instant Slack / Email Alert',
    subtitle: 'Real-Time Team Routing',
    detail:
      'Delivers a structured lead brief directly into your sales Slack channel or founder inbox within seconds of submission, with a 1-click link to the CRM deal.',
    sampleOutput: 'Slack #inbound-eu notified in < 4 seconds with full lead summary',
  },
];

const USE_CASES = [
  {
    index: '01.',
    title: 'Inbound Lead Routing & Enrichment',
    summary:
      'Turn raw website form submissions into qualified, CRM-ready opportunities in seconds. We automate domain enrichment, ICP scoring, duplicate checks, and instant Slack or email routing so high-intent European buyers never wait hours for a reply.',
    stack: 'Webhooks · n8n · OpenAI · HubSpot / Pipedrive',
  },
  {
    index: '02.',
    title: 'Grounded Business AI Chatbots',
    summary:
      'Deploy AI chatbots for small business support trained strictly on your own documentation, pricing PDFs, and help-center URLs. Retrieval grounding and explicit fallback rules prevent hallucinations and escalate complex inquiries to your team.',
    stack: 'PDF & URL Indexing · Strict Source Grounding · Website Widget',
  },
  {
    index: '03.',
    title: 'Multi-App Cloud Syncing',
    summary:
      'Eliminate fragile spreadsheets and manual reconciliation with dependable business process automation across Stripe, Airtable, Notion, Google Workspace, and Xero—complete with execution logging and failure alerts.',
    stack: 'Stripe · Airtable · Notion · Google Workspace · Xero',
  },
];

const AUTOMATION_PACKAGES = [
  {
    tier: 'Tier 1',
    price: '$149',
    delivery: '3–5 Days',
    title: 'Single-Platform AI Support Chatbot',
    description:
      'A grounded customer support or pre-sales AI assistant embedded directly into your website.',
    deliverables: [
      'Trained strictly on up to 50 client URLs or PDF documents',
      'Clean website widget embed matched to your brand palette',
      'Hallucination guardrails + human email handoff trigger',
      '3–5 day fixed-scope delivery with testing walkthrough',
    ],
  },
  {
    tier: 'Tier 2',
    price: '$299',
    delivery: '5–7 Days',
    title: 'Multi-App n8n Workflow Integration',
    description:
      'Custom business process automation connecting your core operational SaaS tools with resilient error handling.',
    deliverables: [
      'Up to 3 connected apps (e.g. Forms, Stripe, Notion, Slack, Xero)',
      'Webhook triggers, schema parsing & automated error-retry alerts',
      'Clean n8n JSON export & technical runbook documentation',
      '5–7 day delivery on your n8n Cloud or self-hosted EU instance',
    ],
    highlighted: true,
  },
  {
    tier: 'Tier 3',
    price: '$499',
    delivery: '7–10 Days',
    title: 'End-to-End Inbound Lead Engine',
    description:
      'Complete automated revenue pipeline from initial website capture through AI qualification and CRM follow-up.',
    deliverables: [
      'Lead capture webhook + automated OpenAI qualification & enrichment',
      'Direct HubSpot or Pipedrive CRM contact and deal creation',
      'Automated personalized first-touch email sequence + Slack alert',
      'Full staging QA, monitoring alerts & 100% workflow ownership',
    ],
  },
];

const AI_FAQS: FaqItem[] = [
  {
    question: 'How do you handle GDPR data privacy for European businesses?',
    answer:
      'We build workflows with European data hygiene by default: we recommend EU-region self-hosted n8n (such as Hetzner Germany/Finland) or EU cloud instances, minimize personal data sent to external LLM endpoints, configure zero-training API settings, and use synthetic test records during development and staging.',
  },
  {
    question: 'Should we choose self-hosted n8n or n8n Cloud?',
    answer:
      'n8n Cloud is the fastest zero-maintenance option for most SMEs who want managed updates out of the box. Self-hosted n8n on an EU VPS (typically €6–€15/month) is ideal if you run high execution volumes or require strict EU data residency. We configure and document either option cleanly.',
  },
  {
    question: 'How do ongoing API token and hosting costs work?',
    answer:
      'You connect your own OpenAI/LLM API account and n8n hosting directly. We never sit in the middle or mark up usage tokens. For typical small business lead routing or support chatbots, monthly API token costs usually range between $5 and $30 depending on volume.',
  },
  {
    question: 'What handover documentation do we receive when the sprint finishes?',
    answer:
      'Every automation sprint includes clean inline sticky-note annotations inside n8n, an exported JSON backup of every workflow, an environment-variable and credential map, and a short Loom walkthrough showing how your team can inspect logs, pause triggers, or update prompts.',
  },
];

export function AiAutomationPage({
  onNavigate,
  onScrollToAudit,
}: AiAutomationPageProps) {
  const [selectedNodeId, setSelectedNodeId] = useState<string>('enrichment');

  const activeNode =
    WORKFLOW_NODES.find((node) => node.id === selectedNodeId) ?? WORKFLOW_NODES[0];

  const jsonLd = useMemo(
    () => ({
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'Service',
          name: 'AI Automation & n8n Workflow Integration Services',
          serviceType: 'AI Workflow Automation',
          provider: {
            '@type': 'Organization',
            name: '5Digital',
            url: 'https://5digital.net/',
          },
          areaServed: ['IE', 'NL', 'EE', 'EU'],
          description:
            'Automate repetitive tasks, CRM lead routing, and customer support with custom n8n workflows and grounded AI chatbots starting at $149.',
          offers: [
            {
              '@type': 'Offer',
              name: 'Single-Platform AI Support Chatbot',
              price: '149',
              priceCurrency: 'USD',
            },
            {
              '@type': 'Offer',
              name: 'Multi-App n8n Workflow Integration',
              price: '299',
              priceCurrency: 'USD',
            },
            {
              '@type': 'Offer',
              name: 'End-to-End Inbound Lead Engine',
              price: '499',
              priceCurrency: 'USD',
            },
          ],
        },
        {
          '@type': 'FAQPage',
          mainEntity: AI_FAQS.map((faq) => ({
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
    title: 'AI Automation & n8n Workflow Integration Services | 5Digital',
    description:
      'Automate repetitive tasks, CRM lead routing, and customer support. Custom n8n workflows and trained AI chatbots starting at $149.',
    path: '/ai-automation/',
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
            <span className="text-[var(--color-brand-navy)]">AI Automation</span>
          </div>

          <div className="mt-6 max-w-4xl">
            <p className="font-mono text-[13px] font-medium text-[var(--color-brand-cobalt)] tabular-nums">
              AI Automation Services <span aria-hidden="true">·</span> n8n Workflow
              Automation Agency <span aria-hidden="true">·</span> From $149 Fixed
            </p>

            <h1 className="mt-4 font-[var(--font-display)] text-[clamp(2.15rem,4vw,3.4rem)] font-bold leading-[1.09] tracking-[-0.03em] text-[var(--color-brand-navy)]">
              Practical AI Automation &amp; Workflow Engineering for Growing Businesses
            </h1>

            <p className="mt-5 max-w-[64ch] text-[16.5px] leading-[1.65] text-[var(--color-ink-secondary)]">
              Eliminate hours of manual copy-pasting, slow lead follow-ups, and
              disconnected apps with resilient n8n workflows and grounded AI support
              agents.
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
                Book an Automation Scope Call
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

      {/* 2. VISUAL WORKFLOW ARCHITECTURE DIAGRAM (CSS/SVG Flowchart) */}
      <section className="py-16 lg:py-22">
        <div className="container-shell">
          <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl">
              <p className="text-[13px] font-medium text-[var(--color-brand-cobalt)]">
                Reference Pipeline Architecture
              </p>
              <h2 className="mt-2 font-[var(--font-display)] text-[clamp(1.65rem,2.8vw,2.2rem)] font-bold leading-[1.15] text-[var(--color-brand-navy)]">
                Automated Inbound Sales Pipeline in n8n
              </h2>
            </div>
            <p className="text-[13px] text-[var(--color-ink-muted)]">
              Select any pipeline node to inspect payload handling
            </p>
          </div>

          <div className="mt-8 rounded-[var(--radius-lg)] border border-[var(--color-border-hairline)] bg-white p-5 sm:p-8 shadow-[var(--shadow-card)]">
            {/* Desktop Horizontal SVG/CSS Flowchart */}
            <div className="hidden lg:block">
              <div className="grid grid-cols-[1fr_44px_1fr_44px_1fr_54px_1.15fr] items-center">
                {/* Node 1: Website Form / Webhook */}
                <button
                  type="button"
                  onClick={() => setSelectedNodeId('webhook')}
                  className={`rounded-[var(--radius-md)] border p-4 text-left transition-colors cursor-pointer ${
                    selectedNodeId === 'webhook'
                      ? 'border-[var(--color-brand-cobalt)] bg-[var(--color-brand-subtle)]'
                      : 'border-[var(--color-border-hairline)] bg-[var(--color-canvas)] hover:border-[var(--color-border-strong)]'
                  }`}
                >
                  <span className="font-mono text-[11px] font-medium text-[var(--color-brand-cobalt)]">
                    01 · TRIGGER
                  </span>
                  <p className="mt-1 font-[var(--font-display)] text-[14px] font-semibold text-[var(--color-brand-navy)]">
                    Website Form / Webhook
                  </p>
                  <p className="mt-1 text-[12px] text-[var(--color-ink-muted)]">
                    HTTPS JSON POST
                  </p>
                </button>

                {/* Arrow 1 -> 2 */}
                <svg viewBox="0 0 44 24" width="44" height="24" className="h-6 w-full" aria-hidden="true">
                  <line
                    x1="2"
                    y1="12"
                    x2="34"
                    y2="12"
                    stroke="#94a3b8"
                    strokeWidth="1.75"
                  />
                  <polygon points="34,7.5 42,12 34,16.5" fill="#2563eb" />
                </svg>

                {/* Node 2: n8n Data Parser */}
                <button
                  type="button"
                  onClick={() => setSelectedNodeId('parser')}
                  className={`rounded-[var(--radius-md)] border p-4 text-left transition-colors cursor-pointer ${
                    selectedNodeId === 'parser'
                      ? 'border-[var(--color-brand-cobalt)] bg-[var(--color-brand-subtle)]'
                      : 'border-[var(--color-border-hairline)] bg-[var(--color-canvas)] hover:border-[var(--color-border-strong)]'
                  }`}
                >
                  <span className="font-mono text-[11px] font-medium text-[var(--color-brand-cobalt)]">
                    02 · TRANSFORM
                  </span>
                  <p className="mt-1 font-[var(--font-display)] text-[14px] font-semibold text-[var(--color-brand-navy)]">
                    n8n Data Parser
                  </p>
                  <p className="mt-1 text-[12px] text-[var(--color-ink-muted)]">
                    Clean &amp; deduplicate
                  </p>
                </button>

                {/* Arrow 2 -> 3 */}
                <svg viewBox="0 0 44 24" width="44" height="24" className="h-6 w-full" aria-hidden="true">
                  <line
                    x1="2"
                    y1="12"
                    x2="34"
                    y2="12"
                    stroke="#94a3b8"
                    strokeWidth="1.75"
                  />
                  <polygon points="34,7.5 42,12 34,16.5" fill="#2563eb" />
                </svg>

                {/* Node 3: OpenAI Lead Enrichment */}
                <button
                  type="button"
                  onClick={() => setSelectedNodeId('enrichment')}
                  className={`rounded-[var(--radius-md)] border p-4 text-left transition-colors cursor-pointer ${
                    selectedNodeId === 'enrichment'
                      ? 'border-[var(--color-brand-cobalt)] bg-[var(--color-brand-subtle)]'
                      : 'border-[var(--color-border-hairline)] bg-[var(--color-canvas)] hover:border-[var(--color-border-strong)]'
                  }`}
                >
                  <span className="font-mono text-[11px] font-medium text-[var(--color-brand-cobalt)]">
                    03 · AI ENRICH
                  </span>
                  <p className="mt-1 font-[var(--font-display)] text-[14px] font-semibold text-[var(--color-brand-navy)]">
                    OpenAI Lead Enrichment
                  </p>
                  <p className="mt-1 text-[12px] text-[var(--color-ink-muted)]">
                    ICP score &amp; summary
                  </p>
                </button>

                {/* Forked SVG Connector 3 -> (4A & 4B) */}
                <svg viewBox="0 0 54 148" width="54" height="148" className="h-[148px] w-full" aria-hidden="true">
                  <path
                    d="M 2 74 C 24 74, 24 34, 44 34"
                    fill="none"
                    stroke="#94a3b8"
                    strokeWidth="1.75"
                  />
                  <polygon points="44,29.5 52,34 44,38.5" fill="#2563eb" />
                  <path
                    d="M 2 74 C 24 74, 24 114, 44 114"
                    fill="none"
                    stroke="#94a3b8"
                    strokeWidth="1.75"
                  />
                  <polygon points="44,109.5 52,114 44,118.5" fill="#2563eb" />
                </svg>

                {/* Branch Outputs: 4A CRM + 4B Slack/Email Alert */}
                <div className="flex flex-col gap-3">
                  <button
                    type="button"
                    onClick={() => setSelectedNodeId('crm')}
                    className={`rounded-[var(--radius-md)] border p-3.5 text-left transition-colors cursor-pointer ${
                      selectedNodeId === 'crm'
                        ? 'border-[var(--color-brand-cobalt)] bg-[var(--color-brand-subtle)]'
                        : 'border-[var(--color-border-hairline)] bg-[var(--color-canvas)] hover:border-[var(--color-border-strong)]'
                    }`}
                  >
                    <span className="font-mono text-[11px] font-medium text-[var(--color-brand-cobalt)]">
                      04A · CRM SYNC
                    </span>
                    <p className="mt-0.5 font-[var(--font-display)] text-[13.5px] font-semibold text-[var(--color-brand-navy)]">
                      HubSpot / Pipedrive CRM
                    </p>
                  </button>

                  <button
                    type="button"
                    onClick={() => setSelectedNodeId('alert')}
                    className={`rounded-[var(--radius-md)] border p-3.5 text-left transition-colors cursor-pointer ${
                      selectedNodeId === 'alert'
                        ? 'border-[var(--color-brand-cobalt)] bg-[var(--color-brand-subtle)]'
                        : 'border-[var(--color-border-hairline)] bg-[var(--color-canvas)] hover:border-[var(--color-border-strong)]'
                    }`}
                  >
                    <span className="font-mono text-[11px] font-medium text-[var(--color-brand-cobalt)]">
                      04B · NOTIFY
                    </span>
                    <p className="mt-0.5 font-[var(--font-display)] text-[13.5px] font-semibold text-[var(--color-brand-navy)]">
                      Instant Slack / Email Alert
                    </p>
                  </button>
                </div>
              </div>
            </div>

            {/* Mobile/Tablet Vertical Flowchart */}
            <div className="flex flex-col gap-2 lg:hidden">
              {WORKFLOW_NODES.map((node, index) => (
                <div key={node.id}>
                  <button
                    type="button"
                    onClick={() => setSelectedNodeId(node.id)}
                    className={`w-full rounded-[var(--radius-md)] border p-4 text-left transition-colors cursor-pointer ${
                      selectedNodeId === node.id
                        ? 'border-[var(--color-brand-cobalt)] bg-[var(--color-brand-subtle)]'
                        : 'border-[var(--color-border-hairline)] bg-[var(--color-canvas)]'
                    }`}
                  >
                    <div className="flex items-baseline justify-between gap-2">
                      <span className="font-mono text-[11px] font-medium text-[var(--color-brand-cobalt)]">
                        {node.step}
                      </span>
                      <span className="text-[12px] text-[var(--color-ink-muted)]">
                        {node.subtitle}
                      </span>
                    </div>
                    <p className="mt-1 font-[var(--font-display)] text-[14.5px] font-semibold text-[var(--color-brand-navy)]">
                      {node.title}
                    </p>
                  </button>
                  {index < 3 && (
                    <div className="flex justify-center py-1" aria-hidden="true">
                      <svg viewBox="0 0 16 20" width="16" height="20" className="h-5 w-4">
                        <line
                          x1="8"
                          y1="0"
                          x2="8"
                          y2="13"
                          stroke="#94a3b8"
                          strokeWidth="1.75"
                        />
                        <polygon points="4,12 8,19 12,12" fill="#2563eb" />
                      </svg>
                    </div>
                  )}
                </div>
              ))}
            </div>

            {/* Selected Node Engineering Inspector */}
            <div className="mt-6 border-t border-[var(--color-border-hairline)] pt-5">
              <div className="flex flex-col gap-3 md:flex-row md:items-start md:justify-between">
                <div className="max-w-2xl">
                  <p className="font-mono text-[12px] font-medium text-[var(--color-brand-cobalt)]">
                    Step {activeNode.step} · {activeNode.title}
                  </p>
                  <p className="mt-1.5 text-[14px] leading-[1.6] text-[var(--color-ink-secondary)]">
                    {activeNode.detail}
                  </p>
                </div>
                <div className="rounded-[var(--radius-sm)] border border-[var(--color-border-hairline)] bg-[var(--color-canvas)] px-3.5 py-2.5 font-mono text-[12px] text-[var(--color-brand-navy)] md:max-w-[360px]">
                  {activeNode.sampleOutput}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. CORE AUTOMATION USE CASES */}
      <section className="border-t border-[var(--color-border-hairline)] bg-white py-16 lg:py-24">
        <div className="container-shell">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl">
              <p className="text-[13px] font-medium text-[var(--color-brand-cobalt)]">
                Business Process Automation
              </p>
              <h2 className="mt-2 font-[var(--font-display)] text-[clamp(1.75rem,3vw,2.4rem)] font-bold leading-[1.15] text-[var(--color-brand-navy)]">
                What We Build &amp; Automate
              </h2>
            </div>
            <p className="max-w-sm text-[13.5px] leading-[1.55] text-[var(--color-ink-muted)]">
              Need a fast front-end site feeding your automations? See our{' '}
              <a
                href="/web-development/"
                onClick={(e) => handleLink(e, '/web-development/')}
                className="font-medium text-[var(--color-brand-cobalt)] underline underline-offset-2 hover:text-[var(--color-brand-hover)]"
              >
                web development sprints
              </a>
              .
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
            {USE_CASES.map((item) => (
              <article
                key={item.title}
                className="flex flex-col justify-between rounded-[var(--radius-lg)] border border-[var(--color-border-hairline)] bg-[var(--color-canvas)] p-6 sm:p-7"
              >
                <div>
                  <span className="font-mono text-[13px] font-medium text-[var(--color-brand-cobalt)] tabular-nums">
                    {item.index}
                  </span>
                  <h3 className="mt-3 font-[var(--font-display)] text-[19px] font-semibold text-[var(--color-brand-navy)]">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-[14.5px] leading-[1.65] text-[var(--color-ink-secondary)]">
                    {item.summary}
                  </p>
                </div>

                <p className="mt-6 border-t border-[var(--color-border-hairline)] pt-4 font-mono text-[12px] text-[var(--color-ink-muted)]">
                  {item.stack}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 4. PRODUCTIZED AUTOMATION PACKAGES */}
      <section className="border-t border-[var(--color-border-hairline)] bg-[var(--color-canvas)] py-16 lg:py-24">
        <div className="container-shell">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl">
              <p className="text-[13px] font-medium text-[var(--color-brand-cobalt)]">
                Fixed-Scope Sprints
              </p>
              <h2 className="mt-2 font-[var(--font-display)] text-[clamp(1.75rem,3vw,2.4rem)] font-bold leading-[1.15] text-[var(--color-brand-navy)]">
                Transparent AI &amp; Automation Pricing
              </h2>
            </div>
            <a
              href="/contact/"
              onClick={(e) => handleLink(e, '/contact/')}
              className="inline-flex items-center gap-1.5 text-[14px] font-medium text-[var(--color-brand-cobalt)] hover:text-[var(--color-brand-hover)] whitespace-nowrap shrink-0"
            >
              <span>Have a custom workflow? Contact us</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
            {AUTOMATION_PACKAGES.map((pkg) => (
              <article
                key={pkg.title}
                className={`flex flex-col justify-between rounded-[var(--radius-lg)] border bg-white p-6 sm:p-7 shadow-[var(--shadow-card)] ${
                  pkg.highlighted
                    ? 'border-[var(--color-brand-cobalt)]'
                    : 'border-[var(--color-border-hairline)]'
                }`}
              >
                <div>
                  <div className="flex items-baseline justify-between gap-3 border-b border-[var(--color-border-hairline)] pb-4">
                    <span className="font-mono text-[12.5px] font-medium text-[var(--color-brand-cobalt)] tabular-nums">
                      {pkg.tier} · {pkg.delivery}
                    </span>
                    <span className="font-mono text-[24px] font-bold text-[var(--color-brand-navy)] tabular-nums">
                      {pkg.price}
                    </span>
                  </div>

                  <h3 className="mt-5 font-[var(--font-display)] text-[19px] font-bold text-[var(--color-brand-navy)]">
                    {pkg.title}
                  </h3>
                  <p className="mt-2 text-[14px] leading-[1.6] text-[var(--color-ink-secondary)]">
                    {pkg.description}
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
                        : 'border border-[var(--color-border-strong)] bg-white text-[var(--color-brand-navy)] hover:border-[var(--color-brand-navy)] hover:bg-[var(--color-canvas)]'
                    }`}
                  >
                    Scope {pkg.tier} ({pkg.price})
                  </a>
                </div>
              </article>
            ))}
          </div>

          {/* Explicit Ownership & Direct Token Note */}
          <div className="mt-8 rounded-[var(--radius-lg)] border border-[var(--color-border-hairline)] bg-white p-6">
            <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
              <div className="max-w-3xl">
                <h3 className="font-[var(--font-display)] text-[15px] font-semibold text-[var(--color-brand-navy)]">
                  100% Direct Ownership — Zero Markup on API Tokens or Hosting
                </h3>
                <p className="mt-1 text-[14px] leading-[1.6] text-[var(--color-ink-secondary)]">
                  Clients pay their own OpenAI/LLM API tokens and n8n Cloud (or self-hosted
                  EU server) hosting directly on their own accounts. You keep full admin
                  credentials, zero vendor lock-in, and complete ownership of every workflow
                  JSON blueprint.
                </p>
              </div>
              <a
                href="/pricing/"
                onClick={(e) => handleLink(e, '/pricing/')}
                className="inline-flex items-center gap-1.5 text-[14px] font-medium text-[var(--color-brand-cobalt)] hover:text-[var(--color-brand-hover)] whitespace-nowrap shrink-0"
              >
                <span>All pricing tiers</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 5. FAQ SECTION */}
      <section className="border-t border-[var(--color-border-hairline)] bg-white py-16 lg:py-24">
        <div className="container-shell max-w-4xl">
          <p className="text-[13px] font-medium text-[var(--color-brand-cobalt)]">
            Technical Clarity
          </p>
          <h2 className="mt-2 font-[var(--font-display)] text-[clamp(1.75rem,3vw,2.3rem)] font-bold leading-[1.15] text-[var(--color-brand-navy)]">
            Frequently Asked Questions About AI Automation
          </h2>

          <div className="mt-8">
            <FaqAccordion items={AI_FAQS} />
          </div>
        </div>
      </section>
    </>
  );
}
