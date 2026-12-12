export interface ComparisonRow {
  category: string;
  feature: string;
  kestrel: string | boolean;
  hubspot: string | boolean;
  salesforce: string | boolean;
  explanation: string;
}

export const COMPARISON_ROWS: ComparisonRow[] = [
  {
    category: 'Licensing & Pricing',
    feature: 'Pricing Model',
    kestrel: 'Pay Once for 1–4 Years ($3.25/mo avg)',
    hubspot: '$50–$150/user/mo recurring',
    salesforce: '$80–$300/user/mo recurring',
    explanation: 'No forced monthly renewals or surprise tiered price hikes.',
  },
  {
    category: 'Licensing & Pricing',
    feature: 'Forced Auto-Renew Traps',
    kestrel: 'Zero — Never auto-renews',
    hubspot: 'Yes — 60-day cancellation notice trap',
    salesforce: 'Yes — Strict multi-year lock-in contracts',
    explanation: 'You choose explicitly when to renew. Never wake up to an unexpected invoice.',
  },
  {
    category: 'Licensing & Pricing',
    feature: 'Included Staff Seats',
    kestrel: 'Up to 100 Seats Included in Pass',
    hubspot: 'Pay for every single user',
    salesforce: 'Pay for every single user',
    explanation: 'Small Team pass includes 10 seats; Enterprise includes 100 seats upfront.',
  },
  {
    category: 'Data Ownership & Sovereignty',
    feature: 'Data Storage Location (BYOS)',
    kestrel: 'Your Google Drive, Dropbox, Local Folder',
    hubspot: 'Proprietary HubSpot Cloud silo',
    salesforce: 'Proprietary Salesforce Cloud silo',
    explanation: 'You own the storage keys. Even if Kestrel vanished, your data is 100% intact.',
  },
  {
    category: 'Data Ownership & Sovereignty',
    feature: 'Vendor Shutdown Risk',
    kestrel: 'Zero — Runs local client-side',
    hubspot: 'Total — Service down = business stopped',
    salesforce: 'Total — Vendor controls access',
    explanation: 'Kestrel runs client-first in your browser reading from your personal cloud or disk.',
  },
  {
    category: 'AI & Automation',
    feature: 'AI Markup & Token Billing',
    kestrel: 'Bring Your Own Key (BYOK) — Zero markup',
    hubspot: 'Expensive proprietary credit packs',
    salesforce: 'Einstein credits & add-on enterprise tiers',
    explanation: 'Use your free or wholesale Google Gemini / OpenAI keys at cost.',
  },
  {
    category: 'Outreach & Comms',
    feature: 'WhatsApp & Email Outreach Fees',
    kestrel: 'Zero fees (Direct WhatsApp + Your SMTP)',
    hubspot: 'Strict email limits & Twilio charges',
    salesforce: 'Marketing Cloud add-on fees',
    explanation: 'Send directly through your existing Workspace / Office 365 or WhatsApp.',
  },
  {
    category: 'User Experience',
    feature: 'Simple vs Complete Mode Toggle',
    kestrel: 'Yes — 1-click speed switch',
    hubspot: 'Cluttered enterprise complexity',
    salesforce: 'Requires certified admin consultants',
    explanation: 'Give solo reps a clean 3-tab view, and give ops the full pipeline engine.',
  },
  {
    category: 'Guarantees',
    feature: 'Instant Refund Policy',
    kestrel: '14-Day Self-Serve Instant Refund',
    hubspot: 'No refunds on annual terms',
    salesforce: 'No refunds on contracts',
    explanation: 'Test risk-free for 14 days with an immediate self-serve refund button.',
  },
];
