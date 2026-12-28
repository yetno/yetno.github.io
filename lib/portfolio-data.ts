export type SystemCategory = 'dashboards' | 'automation' | 'analytics';

export interface SystemAttribute {
  label: string;
  value: string;
  tone: 'primary' | 'secondary';
}

export interface SystemArchitectureSpec {
  label: string;
  value: string;
  tone: 'default' | 'primary' | 'secondary';
}

export interface SystemProject {
  slug: string;
  shortTitle: string;
  title: string;
  category: SystemCategory;
  categoryLabel: string;
  badgeText: string;
  summary: string;
  detailDescription: string;
  shortSummary: string;
  stackSummary: string;
  shortStackLabel: string;
  actionLabel: string;
  detailPillLabel: string;
  detailHighlight: string;
  attributes: SystemAttribute[];
  primaryTabLabel: string;
  secondaryTabLabel: string;
  architectureTitle: string;
  architectureTag: string;
  architectureSpecs: SystemArchitectureSpec[];
  workflowTitle: string;
  workflowSteps: string[];
  scopeTitle: string;
  scopeBody: string;
  solutionTitle: string;
  solutionBody: string;
}

export const SYSTEM_PROJECTS: SystemProject[] = [
  {
    slug: 'sig-csr-pabrik-tuban',
    shortTitle: 'SIG | CSR – Pabrik Tuban',
    title: 'SIG | CSR – Pabrik Tuban Management System',
    category: 'dashboards',
    categoryLabel: 'Dashboards',
    badgeText: '13 Roles · 31 Submenus',
    summary:
      'Web dashboard with 3 core menus, 31 submenus, manual SHA-256 email login, 13-role access control, approval workflow, and dark/light mode.',
    detailDescription:
      'Web management dashboard featuring 3 core menus and 31 submenus, manual SHA-256 email authentication, 13-role access control, multi-stage approval workflows, and dark/light mode support.',
    shortSummary:
      'Web management dashboard with 31 submenus, SHA-256 email login, 13-role access control, and approval workflows.',
    stackSummary: 'Apps Script · Sheets · Drive',
    shortStackLabel: 'Apps Script',
    actionLabel: 'Inspect Case Study',
    detailPillLabel: 'Web Management Dashboard',
    detailHighlight: '13-Role Access Control',
    attributes: [
      { label: 'Core Menus', value: '3 Menus', tone: 'primary' },
      { label: 'Submenus', value: '31 Modules', tone: 'secondary' },
      { label: 'Access Control', value: '13 Roles', tone: 'primary' },
      { label: 'Primary Stack', value: 'Apps Script', tone: 'secondary' },
    ],
    primaryTabLabel: 'Inspect Architecture',
    secondaryTabLabel: 'View Approval Flow',
    architectureTitle: 'System Architecture Specs',
    architectureTag: 'GAS · Sheets · Drive',
    architectureSpecs: [
      { label: 'Auth Security', value: 'Email + SHA-256', tone: 'default' },
      { label: 'Storage Layer', value: 'Sheets + Drive', tone: 'primary' },
      { label: 'UI Theme', value: 'Dark / Light', tone: 'secondary' },
    ],
    workflowTitle: '13-Role Approval Workflow',
    workflowSteps: [
      '1. Authenticate user session via manual email login and SHA-256 hashed credentials.',
      '2. Resolve user permissions across 13 distinct roles to render authorized menus and 31 submenus.',
      '3. Route CSR submissions through multi-stage approval workflows backed by Google Sheets & Drive.',
    ],
    scopeTitle: 'Scope & Requirements',
    scopeBody:
      'Needed a centralized CSR management portal without external server hosting, supporting strict 13-role permissions and multi-level document approvals.',
    solutionTitle: 'Delivered Solution',
    solutionBody:
      'Built a full web app on Google Apps Script, Sheets, Drive, JavaScript, and HTML/CSS with 31 structured submenus and dark/light theme switching.',
  },
  {
    slug: 'google-maps-lead-scraper',
    shortTitle: 'Google Maps Lead Scraper',
    title: 'Google Maps Business Lead Scraper',
    category: 'automation',
    categoryLabel: 'Automation',
    badgeText: 'Lead Enrichment',
    summary:
      'Automated business data extractor from Google Maps that enriches business listings with website email addresses and social media links.',
    detailDescription:
      'Automated business intelligence scraper powered by Python, Playwright, and BeautifulSoup that extracts local Google Maps listings and enriches each record with verified contact emails and social media links.',
    shortSummary:
      'Python & Playwright extractor enriching Google Maps business listings with website emails and social links.',
    stackSummary: 'Python · Playwright · BS4',
    shortStackLabel: 'Playwright',
    actionLabel: 'View Specs',
    detailPillLabel: 'Automated Extraction Pipeline',
    detailHighlight: 'Multi-Stage Enrichment',
    attributes: [
      { label: 'Engine', value: 'Playwright', tone: 'primary' },
      { label: 'HTML Parser', value: 'BeautifulSoup', tone: 'secondary' },
      { label: 'Output Format', value: 'CSV / JSON', tone: 'primary' },
      { label: 'Primary Stack', value: 'Python', tone: 'secondary' },
    ],
    primaryTabLabel: 'Inspect Architecture',
    secondaryTabLabel: 'View Pipeline Flow',
    architectureTitle: 'Extraction Architecture Specs',
    architectureTag: 'Python · Playwright · BS4',
    architectureSpecs: [
      { label: 'Browser Mode', value: 'Headless Chromium', tone: 'default' },
      { label: 'Enrichment', value: 'Email & Socials', tone: 'primary' },
      { label: 'Export Layer', value: 'Structured CSV', tone: 'secondary' },
    ],
    workflowTitle: 'Automated Lead Enrichment Flow',
    workflowSteps: [
      '1. Launch headless Playwright browser across target geographic queries and scroll dynamically through Google Maps results.',
      '2. Parse business profiles, coordinates, categories, ratings, phone numbers, and linked websites into a deduplicated queue.',
      '3. Crawl business homepages and contact pages via BeautifulSoup to extract email addresses and active social media links.',
    ],
    scopeTitle: 'Scope & Requirements',
    scopeBody:
      'Manual lead collection from maps listings and individual company websites was repetitive, slow, and prone to missing contact channels.',
    solutionTitle: 'Delivered Solution',
    solutionBody:
      'Engineered a resilient Python automation pipeline combining Playwright rendering with BeautifulSoup parsing to export outreach-ready datasets.',
  },
  {
    slug: 'fm-moneyball-tool',
    shortTitle: 'FM24/FM26 Moneyball Tool',
    title: 'FM24/FM26 Tactical & Moneyball Tool',
    category: 'analytics',
    categoryLabel: 'Analytics',
    badgeText: 'Moneyball Stats',
    summary:
      'Squad analysis script parsing HTML and CSV exports to rapidly map player statistics and tactical recruitment needs.',
    detailDescription:
      'Data-driven Football Manager squad and recruitment analysis tool that ingests raw HTML and CSV exports, computes role-weighted Moneyball metrics, and highlights tactical gaps across formations.',
    shortSummary:
      'Squad analysis script parsing HTML/CSV exports to map player stats and tactical needs rapidly.',
    stackSummary: 'Python · CSV · HTML Parsing',
    shortStackLabel: 'Python · CSV',
    actionLabel: 'View Specs',
    detailPillLabel: 'Sports Analytics Utility',
    detailHighlight: 'Role-Weighted Scoring',
    attributes: [
      { label: 'Input Format', value: 'HTML / CSV', tone: 'primary' },
      { label: 'Game Support', value: 'FM24 & FM26', tone: 'secondary' },
      { label: 'Evaluation', value: 'Tactical Fit', tone: 'primary' },
      { label: 'Primary Stack', value: 'Python', tone: 'secondary' },
    ],
    primaryTabLabel: 'Inspect Architecture',
    secondaryTabLabel: 'View Analysis Flow',
    architectureTitle: 'Analytics Engine Specs',
    architectureTag: 'Python · CSV · HTML',
    architectureSpecs: [
      { label: 'Ingestion', value: 'Batch HTML/CSV', tone: 'default' },
      { label: 'Metrics Model', value: 'Per-90 Stats', tone: 'primary' },
      { label: 'Use Case', value: 'Squad Scouting', tone: 'secondary' },
    ],
    workflowTitle: 'Tactical Evaluation Workflow',
    workflowSteps: [
      '1. Export custom squad and shortlist views directly from Football Manager as HTML or CSV tables.',
      '2. Normalize player attribute ranges, wage structures, and per-90 match statistics using Python parsing scripts.',
      '3. Rank candidates by tactical role suitability to pinpoint undervalued transfers and squad depth needs.',
    ],
    scopeTitle: 'Scope & Requirements',
    scopeBody:
      'Comparing dozens of scouting shortlist players manually inside the in-game UI obscures underlying per-90 efficiency and contract value.',
    solutionTitle: 'Delivered Solution',
    solutionBody:
      'Built a fast local Python parser that transforms raw FM exports into clear, comparable recruitment matrices for rapid tactical decisions.',
  },
  {
    slug: 'cloud-content-ai-pipeline',
    shortTitle: 'Cloud Content & AI Pipeline',
    title: 'Automated Cloud Content & AI Pipeline',
    category: 'automation',
    categoryLabel: 'Automation',
    badgeText: 'Cloud & AI',
    summary:
      'Automated cloud-based content generation and processing workflow integrating Hugging Face Spaces, Cloudflare, and OpenRouter.',
    detailDescription:
      'End-to-end cloud automation pipeline orchestrating Hugging Face Spaces compute, Cloudflare edge routing, and OpenRouter LLM endpoints for scheduled content generation and structured processing.',
    shortSummary:
      'Automated cloud workflows powered by Hugging Face Spaces, Cloudflare, and OpenRouter.',
    stackSummary: 'HF Spaces · Cloudflare · OpenRouter',
    shortStackLabel: 'Cloudflare',
    actionLabel: 'View Specs',
    detailPillLabel: 'Cloud Automation Workflow',
    detailHighlight: 'Edge + Model Routing',
    attributes: [
      { label: 'Compute Host', value: 'HF Spaces', tone: 'primary' },
      { label: 'Edge Layer', value: 'Cloudflare', tone: 'secondary' },
      { label: 'Model Gateway', value: 'OpenRouter', tone: 'primary' },
      { label: 'Workflow', value: 'Automated', tone: 'secondary' },
    ],
    primaryTabLabel: 'Inspect Architecture',
    secondaryTabLabel: 'View Pipeline Flow',
    architectureTitle: 'Cloud Pipeline Specs',
    architectureTag: 'HF Spaces · CF · OpenRouter',
    architectureSpecs: [
      { label: 'Orchestration', value: 'HF Spaces', tone: 'default' },
      { label: 'Routing & Proxy', value: 'Cloudflare', tone: 'primary' },
      { label: 'Inference API', value: 'OpenRouter', tone: 'secondary' },
    ],
    workflowTitle: 'Automated Content Workflow',
    workflowSteps: [
      '1. Trigger processing jobs via lightweight Cloudflare edge routes with clean request validation and caching.',
      '2. Execute transformation tasks and prompt chains routed flexibly across models through OpenRouter.',
      '3. Run long-lived workers and interactive previews inside Hugging Face Spaces with minimal infrastructure overhead.',
    ],
    scopeTitle: 'Scope & Requirements',
    scopeBody:
      'Needed a low-cost, zero-maintenance cloud workflow capable of chaining content drafting, formatting, and automated processing reliably.',
    solutionTitle: 'Delivered Solution',
    solutionBody:
      'Connected Cloudflare edge services with Hugging Face Spaces and OpenRouter to deliver a modular, easily adaptable content pipeline.',
  },
];

export const ANALYTICS_METRICS = [
  {
    label: 'CSR Portal Scope',
    value: '31 Submenus',
    sublabel: '13 role-based access levels',
    tone: 'primary' as const,
  },
  {
    label: 'Logistics Ops',
    value: '29+ Months',
    sublabel: 'SPX Express First, Last & Floor',
    tone: 'secondary' as const,
  },
  {
    label: 'Automation Stack',
    value: 'Python + GAS',
    sublabel: 'Playwright, BS4 & Apps Script',
    tone: 'primary' as const,
  },
];

export const ANALYTICS_PROJECTS = [
  {
    stack: 'Python · CSV & HTML Parsing',
    title: 'FM24/FM26 Tactical & Moneyball Tool',
    description:
      'Recruiting and match performance analyzer built on Football Manager HTML/CSV exports to evaluate tactical efficiency and player value.',
    href: '/systems',
    cta: 'View Systems',
  },
  {
    stack: 'Python · Playwright · BeautifulSoup',
    title: 'Google Maps Business Lead Scraper',
    description:
      'Automated lead extraction pipeline gathering local business contacts, ratings, and coordinates into structured datasets for outreach.',
    href: '/systems',
    cta: 'View Systems',
  },
  {
    stack: 'Google Apps Script · Sheets',
    title: 'SIG | CSR – Pabrik Tuban Analytics',
    description:
      'Real-time CSR program monitoring, approval workflow tracking, and multi-role reporting across 3 menus and 31 submenus.',
    href: '/systems/sig-csr-pabrik-tuban',
    cta: 'Inspect Case Study',
  },
];

export const EXPERIENCE_TIMELINE = [
  {
    role: 'Floor Controller · SPX Express (via outsourcing vendor)',
    period: 'Oktober 2026 – Sekarang',
    description:
      'Managing warehouse operational flow directly from the floor (Senin – Sabtu, 15:00 – 23:00), coordinating parcel sorting, staging, and dispatch targets.',
    tone: 'secondary' as const,
  },
  {
    role: 'Operational Administrator · SPX Express',
    period: '11 bulan',
    description:
      'Handled hub operational administration, daily throughput reporting, and workflow coordination at Temayang Hub, Kecamatan Dander, Bojonegoro.',
    tone: 'primary' as const,
  },
  {
    role: 'First-Mile Daily Worker Operator · SPX Express',
    period: 'Agustus 2025 – Oktober 2025 (3 bulan)',
    description:
      'Executed first-mile parcel receiving, scanning, and outbound processing to keep hub intake schedules on track.',
    tone: 'primary' as const,
  },
  {
    role: 'Last-Mile Daily Worker Operator · SPX Express',
    period: '15 bulan',
    description:
      'Managed last-mile parcel sorting and courier route distribution for timely regional delivery.',
    tone: 'primary' as const,
  },
];

export const CORE_TOOLKIT = [
  { label: 'Floor Control & Logistics', tone: 'secondary' as const },
  { label: 'Python & Playwright', tone: 'primary' as const },
  { label: 'Google Apps Script', tone: 'secondary' as const },
  { label: 'Arch Linux (bspwm)', tone: 'primary' as const },
  { label: 'HTML / CSS / JS / Three.js', tone: 'secondary' as const },
  { label: 'Computer Networking', tone: 'primary' as const },
];

export const CONTACT_EMAIL = 'personal.suyitno@gmail.com';
export const CONTACT_PHONE_DISPLAY = '+62 895622737490';
export const CONTACT_PHONE_HREF = 'tel:+62895622737490';
