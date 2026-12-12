export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: 'Licensing' | 'BYOS & Privacy' | 'BYOK AI' | 'Features & Migration';
}

export const FAQ_ITEMS: FAQItem[] = [
  {
    id: 'faq-1',
    category: 'Licensing',
    question: 'What does "1 to 4 years upfront, zero auto-renew traps" mean?',
    answer:
      'Traditional CRMs lure you in with low teaser rates and sneakily trap you into auto-renewing contracts that escalate each year. With Kestrel CRM, you buy a pass for 30 Days, 1 Year, 2 Years, 3 Years, or 4 Years. When your pass approaches expiration, we notify you once. If you choose not to renew, workspace access pauses with zero surprise charges—and because all your contacts, deals, and documents are already saved directly inside your own Google Drive, OneDrive, Dropbox, or Local Folder, you never lose ownership of your data.',
  },
  {
    id: 'faq-2',
    category: 'Licensing',
    question: 'How do staff seats work? Can I add more seats later?',
    answer:
      'Every pass includes generous team seats: 30-Day includes 5 staff, Starter (1-Year) includes 3 staff, Small Team (2-Year) includes 10 staff, Growing Company (3-Year) includes 30 staff, and Enterprise (4-Year) includes 100 staff. If your team expands, you can purchase Extra Seat Add-On Packs (+1, +5, or +10 seats) at any time. Extra seats attach to your current pass without extending your renewal date.',
  },
  {
    id: 'faq-3',
    category: 'Licensing',
    question: 'How does the 14-Day Self-Serve Instant Refund Guarantee work?',
    answer:
      'If you decide Kestrel CRM isn’t the right fit within 14 days of purchase, visit your account billing portal and click "Request Instant Refund". Your pass is refunded automatically to your original payment method—no awkward sales calls, no support ticket delays, no questions asked.',
  },
  {
    id: 'faq-4',
    category: 'BYOS & Privacy',
    question: 'What is Bring Your Own Storage (BYOS) and why does it prevent shutdown risk?',
    answer:
      'Kestrel CRM is a frontend-first application. When you create contacts, deals, or quotes, the data is encrypted and saved directly into your personal Google Drive (inside an isolated AppFolder), Microsoft OneDrive, Dropbox, or a Local Folder on your hard drive via the File System Access API. Because Kestrel servers never hold your database, you have zero shutdown anxiety—if our company were to disappear, you could still run Kestrel locally.',
  },
  {
    id: 'faq-5',
    category: 'BYOS & Privacy',
    question: 'What Google OAuth scopes does Kestrel CRM request?',
    answer:
      'We strictly request only the minimal `https://www.googleapis.com/auth/drive.file` and `https://www.googleapis.com/auth/drive.appdata` scopes. This gives Kestrel CRM permission only to files created by the application itself. Kestrel CANNOT view, read, or alter your personal Google Drive documents, photos, or sheets.',
  },
  {
    id: 'faq-6',
    category: 'BYOK AI',
    question: 'How does Bring Your Own Key (BYOK) AI save me money?',
    answer:
      'Legacy CRM providers charge $30–$80/user/mo for basic AI features by marking up raw model tokens by 1,000%+. Kestrel CRM lets you paste your personal Google Gemini or OpenAI API key. Google Gemini 1.5/2.0 Flash offers massive free tiers for everyday sales summaries, and wholesale costs for heavy usage are pennies per month. You pay zero markup to Kestrel.',
  },
  {
    id: 'faq-7',
    category: 'Features & Migration',
    question: 'Can I import my data from HubSpot, Salesforce, Pipedrive, or CSV?',
    answer:
      'Yes. Kestrel includes a universal CSV Import wizard with automatic column header mapping. Simply export your contacts and deals from HubSpot, Salesforce, Zoho, or Pipedrive as CSV files, upload them into Kestrel, and our importer will map your fields in under 3 minutes.',
  },
  {
    id: 'faq-8',
    category: 'Features & Migration',
    question: 'What is the difference between Simple Mode and Complete Mode?',
    answer:
      'Simple Mode gives solo reps, freelancers, and consultants an uncluttered view focused purely on contacts, active deals, and urgent to-dos. Complete Mode reveals advanced pipeline stages, multi-currency quotes, product SKUs, team assignment, and deep sales velocity analytics. You can switch between them in one click anytime.',
  },
];
