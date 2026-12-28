export interface BlogArticleMeta {
  slug: string;
  href: string;
  category: string;
  readTime: string;
  publishedDate: string;
  publishedIso: string;
  targetKeyword: string;
  metaTitle: string;
  metaDescription: string;
  h1: string;
  excerpt: string;
  relatedServiceLabel: string;
  relatedServiceHref: string;
}

export const BLOG_ARTICLES: BlogArticleMeta[] = [
  {
    slug: 'how-much-does-small-business-website-cost',
    href: '/blog/how-much-does-small-business-website-cost/',
    category: 'Web Development & Economics',
    readTime: '4 min read',
    publishedDate: 'December 2026',
    publishedIso: '2026-12-10',
    targetKeyword: 'how much does a small business website cost',
    metaTitle: 'How Much Does a Small Business Website Cost in 2026–2027? | 5Digital',
    metaDescription:
      'A transparent breakdown of small business website costs across Europe—comparing DIY builders, local agencies, and fixed-price remote sprints.',
    h1: 'How Much Does a Small Business Website Cost in 2026–2027?',
    excerpt:
      'A transparent breakdown comparing DIY website builders, €2,500–€8,000+ local agencies, and fixed-price remote sprints under $500 across Ireland, the Netherlands, and Europe.',
    relatedServiceLabel: 'Web Development Packages',
    relatedServiceHref: '/web-development/',
  },
  {
    slug: 'what-is-n8n-workflow-automation-for-business',
    href: '/blog/what-is-n8n-workflow-automation-for-business/',
    category: 'AI & Workflow Automation',
    readTime: '4 min read',
    publishedDate: 'December 2026',
    publishedIso: '2026-12-10',
    targetKeyword: 'what is n8n workflow automation',
    metaTitle: 'What Is n8n and How Can Small Businesses Use It to Automate Work?',
    metaDescription:
      'Discover how n8n workflow automation connects your website forms, CRM, and OpenAI agents without expensive per-task SaaS fees.',
    h1: 'What Is n8n and How Can Small Businesses Use It to Automate Work?',
    excerpt:
      'How fair-code n8n automation connects website forms, HubSpot/Pipedrive CRM, Stripe, and OpenAI agents on predictable EU hosting without per-task Zapier fees.',
    relatedServiceLabel: 'AI & n8n Workflow Automation Sprints',
    relatedServiceHref: '/ai-automation/',
  },
  {
    slug: 'how-much-does-saas-mvp-development-cost',
    href: '/blog/how-much-does-saas-mvp-development-cost/',
    category: 'SaaS MVP & Startups',
    readTime: '4 min read',
    publishedDate: 'December 2026',
    publishedIso: '2026-12-10',
    targetKeyword: 'how much does SaaS MVP development cost',
    metaTitle: 'How Much Does SaaS MVP Development Cost for Early-Stage Founders?',
    metaDescription:
      'Learn how startup founders validate software ideas with clickable prototypes ($249) and focused micro-MVPs ($499) before spending tens of thousands.',
    h1: 'How Much Does SaaS MVP Development Cost for Early-Stage Founders?',
    excerpt:
      'Why early-stage founders split software validation into a $249 clickable Figma prototype and a $499 single-feature micro-SaaS MVP before committing major capital.',
    relatedServiceLabel: 'SaaS MVP & Rapid Prototyping Sprints',
    relatedServiceHref: '/saas-mvp-development/',
  },
];
