export interface GuideStep {
  title: string;
  description: string;
  codeSnippet?: string;
  tips?: string[];
}

export interface SetupGuide {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  estimatedMinutes: string;
  badge: string;
  overview: string;
  steps: GuideStep[];
  faqReference?: string;
}

export const SETUP_GUIDES: SetupGuide[] = [
  {
    id: 'quick-start',
    slug: 'quick-start',
    title: 'Quick Start: Using Kestrel CRM in 5 Minutes',
    subtitle: 'From zero to your first tracked deal in under five minutes without complex onboarding.',
    estimatedMinutes: '5 min read',
    badge: 'Beginner',
    overview:
      'Kestrel CRM is designed to be usable the second you launch it. You can explore immediately in sandbox mode or link your personal cloud storage to begin logging real deals.',
    steps: [
      {
        title: 'Step 1: Launch Kestrel in Your Browser',
        description:
          'Open https://app.getkestrelcrm.com in Chrome, Edge, Safari, or Firefox. No software installation is required; Kestrel runs as a fast local-first web app.',
        tips: [
          'Add Kestrel as a Chrome or Edge PWA app for a native windowed desktop experience.',
          'Try launching with ?demo=true to experiment with preloaded dummy pipeline data first.',
        ],
      },
      {
        title: 'Step 2: Choose Your Initial View (Simple vs Complete Mode)',
        description:
          'Look at the top-right toolbar switch. Choose Simple Mode if you are a solo operator who wants a fast 3-column contact book, or Complete Mode if you need deal stages, quotes, and team assignments.',
      },
      {
        title: 'Step 3: Connect Your Personal Cloud Storage (BYOS)',
        description:
          'Navigate to Settings → Storage. Choose Google Drive, OneDrive, Dropbox, or Local Folder. When authenticating with Google, approve the minimal drive.file scope.',
      },
      {
        title: 'Step 4: Create Your First Pipeline Deal',
        description:
          'Click the "+ New Deal" button. Enter the deal name, customer company, expected revenue value, and target close date. Drag the card across the Kanban board.',
      },
      {
        title: 'Step 5: Invite Your Included Staff Members',
        description:
          'Go to Settings → Team & Seats. Generate unique team invite links for up to the seat limit included in your pass (e.g., 10 seats for Small Team).',
      },
    ],
  },
  {
    id: 'byok-guide',
    slug: 'byok-guide',
    title: 'BYOK Guide: How to Get & Add Your Free/Paid Gemini or OpenAI API Key',
    subtitle: 'Unlock zero-markup AI deal summaries and automated follow-ups using your own API key.',
    estimatedMinutes: '6 min read',
    badge: 'AI Setup',
    overview:
      'Instead of charging you $30–$80/user/mo for AI, Kestrel lets you bring your own key directly from Google AI Studio or OpenAI. For 95% of sales teams, Google Gemini 1.5/2.0 Flash is 100% free under everyday tier limits.',
    steps: [
      {
        title: 'Option A: Getting a Free Google Gemini API Key (Recommended)',
        description:
          '1. Visit https://aistudio.google.com/app/apikey and sign in with your Google Account.\n2. Click "Create API Key" and choose a project.\n3. Copy the resulting key string (starts with "AIza...").',
        codeSnippet: 'AIzaSyA... (Google Gemini 1.5 / 2.0 Flash supported)',
        tips: [
          'Gemini Flash provides generous free requests per minute—ideal for daily CRM summaries.',
          'Your API key is stored securely in your browser and sent directly to Google. Kestrel servers never intercept it.',
        ],
      },
      {
        title: 'Option B: Getting an OpenAI API Key',
        description:
          '1. Visit https://platform.openai.com/api-keys.\n2. Sign in or create an account, then click "+ Create new secret key".\n3. Copy the key (starts with "sk-...").',
        codeSnippet: 'sk-proj-... (GPT-4o mini or GPT-4o supported)',
      },
      {
        title: 'Step 3: Paste Key into Kestrel CRM Settings',
        description:
          'Inside Kestrel CRM, navigate to Settings → AI Copilot. Select your provider (Google Gemini or OpenAI), paste your key into the secure field, and click "Test Connection".',
      },
      {
        title: 'Step 4: Test Deal Summary & Email Drafting',
        description:
          'Open any deal or contact card, click "AI Copilot", and click "Draft Follow-up". Watch the model instantly generate tailored outreach based on your actual deal notes.',
      },
    ],
  },
  {
    id: 'byos-guide',
    slug: 'byos-guide',
    title: 'BYOS Guide: Connecting Google Drive, OneDrive, Dropbox, or Local Folder',
    subtitle: 'Store your entire CRM dataset in your private storage with zero vendor shutdown risk.',
    estimatedMinutes: '7 min read',
    badge: 'Data Sovereignty',
    overview:
      'Bring Your Own Storage (BYOS) means your CRM database is stored in files you own. Kestrel uses client-side encryption and direct cloud APIs to keep your data synchronised across your devices.',
    steps: [
      {
        title: 'Method 1: Google Drive (AppFolder Isolation)',
        description:
          'Click Settings → Storage → Google Drive. Complete the standard Google OAuth popup. Kestrel requests only `drive.file` and `drive.appdata` permissions, keeping the CRM database safely isolated inside a hidden private application folder in your Google Drive.',
        tips: [
          'Kestrel CANNOT access your personal Google Docs, Sheets, or photos.',
          'Re-syncing on another laptop takes 5 seconds: just sign into the same Google account in Kestrel.',
        ],
      },
      {
        title: 'Method 2: Microsoft OneDrive & SharePoint',
        description:
          'Select Microsoft OneDrive in Storage Settings. Authorize via your personal Microsoft or work Microsoft 365 tenant. Data is persisted into your OneDrive `Apps/KestrelCRM` directory.',
      },
      {
        title: 'Method 3: Dropbox Sync',
        description:
          'Select Dropbox, sign in, and authorize the sandboxed App Folder. Kestrel writes JSON snapshot records and media attachments directly to your Dropbox.',
      },
      {
        title: 'Method 4: Local Hard Drive Folder (Air-Gapped & Local-Only)',
        description:
          'If you work in a high-security environment and want zero cloud dependencies, choose "Local Folder". Kestrel uses the browser File System Access API to read and write database files directly on your local SSD/hard disk.',
      },
    ],
  },
  {
    id: 'migration-guide',
    slug: 'migration-guide',
    title: 'Migration Guide: Importing from Salesforce, HubSpot, Pipedrive, Zoho & CSV',
    subtitle: 'Transfer your contacts, accounts, and active pipelines into Kestrel without losing notes.',
    estimatedMinutes: '8 min read',
    badge: 'Migration',
    overview:
      'Migrating from an expensive legacy CRM takes under 5 minutes using Kestrel’s Universal CSV Importer. We automatically detect standard fields like First Name, Email, Phone, Company, Deal Stage, and Deal Amount.',
    steps: [
      {
        title: 'Step 1: Export Your CSVs from Your Old CRM',
        description:
          '• HubSpot: Contacts → Export → CSV (select "All properties")\n• Salesforce: Reports → Contacts & Deals Report → Export Details (CSV)\n• Pipedrive: Tools → Export data → Deals / People (CSV)\n• Zoho CRM: Setup → Data Administration → Export (CSV)',
      },
      {
        title: 'Step 2: Open Kestrel CSV Importer',
        description:
          'In Kestrel CRM, click Settings → Import & Export → "Import CSV". Drag and drop your exported contacts or deals file.',
      },
      {
        title: 'Step 3: Confirm Automatic Column Mapping',
        description:
          'Kestrel inspects your CSV headers and matches them to standard fields. If you have custom fields (e.g. "Lead Source", "Contract Tier"), Kestrel will automatically create matching custom fields.',
        tips: [
          'Preview the first 5 rows before importing to ensure phone numbers and currency symbols parse cleanly.',
          'Duplicate detection runs automatically to prevent re-importing existing contacts.',
        ],
      },
      {
        title: 'Step 4: Execute Import & Verify Pipeline',
        description:
          'Click "Import Records". A progress bar processes thousands of records locally in seconds. When complete, your Kanban board and contact directory reflect all migrated deals.',
      },
    ],
  },
  {
    id: 'outreach-guide',
    slug: 'outreach-guide',
    title: 'Outreach Guide: Zero-Fee WhatsApp & Gmail/Outlook/Zoho SMTP Setup',
    subtitle: 'Communicate with prospects directly from Kestrel without paying per-message Twilio fees.',
    estimatedMinutes: '6 min read',
    badge: 'Comms Setup',
    overview:
      'Why pay high third-party API surcharges to email your own clients? Kestrel connects directly to WhatsApp Web, Gmail, Outlook, and custom SMTP relays, giving you zero-fee multichannel outreach.',
    steps: [
      {
        title: 'Step 1: Set Up Zero-Fee WhatsApp Web Integration',
        description:
          'In Kestrel, every contact with a valid phone number displays a WhatsApp icon. Clicking this icon opens WhatsApp Web (or desktop app) with your pre-filled, personalized CRM template. Zero Twilio fees and zero setup hurdles.',
      },
      {
        title: 'Step 2: Connect Your SMTP for 1-to-1 Emailing',
        description:
          'Navigate to Settings → Email & Outreach. Enter your SMTP host, port (587 or 465), your email address, and an app-specific password.',
        tips: [
          'For Google Workspace / Gmail: Generate an App Password in your Google Account Security settings.',
          'For Microsoft 365: Use smtp.office365.com on port 587 with STARTTLS enabled.',
          'For Zoho: Use smtppro.zoho.com on port 465 with SSL.',
        ],
      },
      {
        title: 'Step 3: Create Outreach Templates with Dynamic Merge Tags',
        description:
          'Go to Settings → Templates. Use {{first_name}}, {{company}}, {{deal_amount}}, and {{custom_field}} tags to build fast one-click outreach responses.',
      },
      {
        title: 'Step 4: Log Outreach Activity Directly to Contact Timeline',
        description:
          'Every email or WhatsApp sent from Kestrel is timestamped and saved into the contact’s 360° activity timeline so your whole team knows when the client was last touched.',
      },
    ],
  },
];
