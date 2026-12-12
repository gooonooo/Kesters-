export interface FeatureItem {
  id: string;
  name: string;
  description: string;
  badge?: string;
}

export interface FeaturePillar {
  number: string;
  title: string;
  subtitle: string;
  iconName: string;
  features: FeatureItem[];
}

export const FEATURE_PILLARS: FeaturePillar[] = [
  {
    number: '01',
    title: 'Pipeline & Deal Operations',
    subtitle: 'Tactile deal management with stage customization, drag-and-drop Kanban, and velocity insights.',
    iconName: 'Kanban',
    features: [
      {
        id: 'feat-1',
        name: 'Interactive Visual Kanban',
        description: 'Smooth drag-and-drop pipeline visualization with real-time deal totals across stages.',
      },
      {
        id: 'feat-2',
        name: 'Simple vs Complete Mode Switch',
        description: 'Instantly toggle between high-speed minimal view and dense enterprise operations in 1 click.',
      },
      {
        id: 'feat-3',
        name: 'Multi-Pipeline Architecture',
        description: 'Run distinct sales funnels for outbound prospecting, agency retainers, and upsells.',
      },
      {
        id: 'feat-4',
        name: 'Deal Velocity & Stagnation Alerts',
        description: 'Visual time-in-stage counters flagging deals requiring immediate follow-up attention.',
      },
      {
        id: 'feat-5',
        name: 'Weighted Value & Forecast Calculations',
        description: 'Automatic deal probability weighting with expected revenue date forecasts.',
      },
      {
        id: 'feat-6',
        name: 'Loss Reason & Won Analysis',
        description: 'Structured win/loss post-mortems for continuous sales process refinement.',
      },
    ],
  },
  {
    number: '02',
    title: 'Contact & Account Intelligence',
    subtitle: 'Unified address book, activity feeds, company hierarchies, and smart deduplication.',
    iconName: 'Users',
    features: [
      {
        id: 'feat-7',
        name: '360° Activity Timeline',
        description: 'Consolidated history of emails, WhatsApp chats, calls, meeting notes, and quotes.',
      },
      {
        id: 'feat-8',
        name: 'Company & Hierarchy Grouping',
        description: 'Map parent-subsidiary enterprise accounts with multiple stakeholders per deal.',
      },
      {
        id: 'feat-9',
        name: 'Smart Contact Deduplication',
        description: 'Automatic fuzzy matching on email, phone number, and domain to keep lists pristine.',
      },
      {
        id: 'feat-10',
        name: 'Custom Field Builder',
        description: 'Create text, date, dropdown, currency, and multi-select fields without database migrations.',
      },
      {
        id: 'feat-11',
        name: 'Saved Filter Segments',
        description: 'Instant dynamic segmentation by industry, deal stage, last contacted date, or city.',
      },
      {
        id: 'feat-12',
        name: 'Bulk Contact Tagging & Action Bar',
        description: 'Batch edit owners, assign tags, or schedule follow-up tasks in seconds.',
      },
    ],
  },
  {
    number: '03',
    title: 'Quotes, Invoices & Product Catalog',
    subtitle: 'Create polished customer estimates, line-item invoices, and track payments without extra software.',
    iconName: 'FileText',
    features: [
      {
        id: 'feat-13',
        name: 'Instant Quote Generation',
        description: 'Produce clean PDF-ready estimates with discount logic, tax calculation, and terms.',
      },
      {
        id: 'feat-14',
        name: 'Multi-Currency Support',
        description: 'Quote and track deals in USD, EUR, GBP, CAD, AUD, SGD, and 20+ global currencies.',
      },
      {
        id: 'feat-15',
        name: 'Reusable Product & Service SKUs',
        description: 'Centralized price catalog with preset descriptions, rates, and unit pricing.',
      },
      {
        id: 'feat-16',
        name: 'One-Click Quote-to-Invoice Conversion',
        description: 'Convert signed proposals directly into finalized customer billing records.',
      },
      {
        id: 'feat-17',
        name: 'Custom Brand Invoice Templates',
        description: 'Embed your company logo, bank transfer details, and payment instructions.',
      },
      {
        id: 'feat-18',
        name: 'Payment Status Tracking',
        description: 'Mark invoices as Draft, Sent, Paid, or Overdue with receivables summary widgets.',
      },
    ],
  },
  {
    number: '04',
    title: 'BYOK AI Copilot & Sales Automation',
    subtitle: 'Plug in your personal Gemini or OpenAI key for zero-markup AI drafting and deal summaries.',
    iconName: 'Sparkles',
    features: [
      {
        id: 'feat-19',
        name: 'Zero-Markup Bring Your Own Key',
        description: 'Use free or wholesale Google Gemini and OpenAI API keys directly from your browser.',
      },
      {
        id: 'feat-20',
        name: 'Context-Aware Email Drafting',
        description: 'Generate hyper-personalized proposal follow-ups referencing specific deal notes.',
      },
      {
        id: 'feat-21',
        name: 'Meeting & Call Summarizer',
        description: 'Paste transcript notes to instantly extract actionable next steps and deal risks.',
      },
      {
        id: 'feat-22',
        name: 'Deal Health & Sentiment Scoring',
        description: 'AI sentiment detection assessing buyer hesitation and suggested objections handling.',
      },
      {
        id: 'feat-23',
        name: 'Automated Task Recommendation',
        description: 'Smart suggestions on next outreach touchpoints based on days elapsed.',
      },
      {
        id: 'feat-24',
        name: 'Zero Vendor Data Mining',
        description: 'Prompts go straight to your AI provider; Kestrel never logs, trains, or views your text.',
      },
    ],
  },
  {
    number: '05',
    title: 'Zero-Fee Outreach & Communication',
    subtitle: 'Connect WhatsApp Web and your own Gmail, Outlook, or Zoho SMTP with zero per-message charges.',
    iconName: 'MessageSquare',
    features: [
      {
        id: 'feat-25',
        name: 'Zero-Fee WhatsApp Direct Click-to-Chat',
        description: 'Launch WhatsApp chats with pre-filled CRM templates without paying Twilio fees.',
      },
      {
        id: 'feat-26',
        name: 'Gmail, Outlook & SMTP Relay',
        description: 'Send outbound sales emails and proposals directly via Gmail OAuth, Microsoft Outlook/365 OAuth, or custom SMTP relay with zero per-message fees.',
      },
      {
        id: 'feat-27',
        name: 'Outreach Email Template Library',
        description: 'Store reusable cold outreach, demo confirmation, and contract renewal templates.',
      },
      {
        id: 'feat-28',
        name: 'Dynamic Merge Variables',
        description: 'Automatically inject contact names, companies, deal amounts, and custom fields.',
      },
      {
        id: 'feat-29',
        name: 'Direct Call Logging & Voice Memos',
        description: 'Record timestamped call summaries with duration and next steps attached to contacts.',
      },
    ],
  },
  {
    number: '06',
    title: 'BYOS Sovereignty & Zero-Lockin Migration',
    subtitle: 'Complete ownership of your CRM database stored directly in your own cloud drive or local machine.',
    iconName: 'ShieldCheck',
    features: [
      {
        id: 'feat-30',
        name: 'Bring Your Own Storage (BYOS)',
        description: 'Sync state to Google Drive (AppFolder), OneDrive, Dropbox, or a Local Folder.',
      },
      {
        id: 'feat-31',
        name: 'Zero Shutdown Anxiety',
        description: 'If Kestrel servers vanished tomorrow, your CRM continues working on your device.',
      },
      {
        id: 'feat-32',
        name: 'Universal CSV Import Engine',
        description: 'Effortless column mapping for Salesforce, HubSpot, Pipedrive, Zoho, and spreadsheets.',
      },
      {
        id: 'feat-33',
        name: 'One-Click Full JSON/CSV Export',
        description: 'Download your entire database, pipelines, and activity records at any moment.',
      },
      {
        id: 'feat-34',
        name: 'Multi-Staff Role Permissions',
        description: 'Control viewing, editing, and export permissions across all collaborative seats.',
      },
    ],
  },
];

export interface RoadmapItem {
  id: string;
  title: string;
  status: 'In Active Development' | 'Next Up' | 'Planned';
  description: string;
  quarter: string;
  highlight?: boolean;
}

export const ROADMAP_ITEMS: RoadmapItem[] = [
  {
    id: 'road-1',
    title: 'Two-Way Google & Outlook Calendar Sync',
    status: 'In Active Development',
    quarter: 'Q1 Priority',
    highlight: true,
    description:
      'Seamless bidirectional sync between your CRM meetings and Google Calendar / Microsoft 365, with auto-logging to contact records.',
  },
  {
    id: 'road-2',
    title: 'Offline-First Native PWA Mobile Experience',
    status: 'In Active Development',
    quarter: 'Q2',
    description:
      'Full offline capability on iOS and Android with background sync to your BYOS storage when connectivity returns.',
  },
  {
    id: 'road-3',
    title: 'Custom Revenue Cohort & Funnel Visualizer',
    status: 'Next Up',
    quarter: 'Q2',
    description:
      'Interactive executive reports comparing deal velocity across marketing channels and rep performance cohorts.',
  },
  {
    id: 'road-4',
    title: 'Webhooks & Zapier / Make.com Direct Connectors',
    status: 'Planned',
    quarter: 'Q3',
    description:
      'Trigger webhooks on deal won/lost events and ingest leads from landing pages into your private storage.',
  },
];
