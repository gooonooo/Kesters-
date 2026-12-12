import React from 'react';
import { Database, Lock, ShieldCheck } from 'lucide-react';
import { SEOHead } from '../components/SEOHead';

export const PrivacyPage: React.FC = () => {
  return (
    <div className="w-full">
      <SEOHead
        title="Privacy Policy & Google OAuth Compliance | Kestrel CRM"
        description="Kestrel CRM Privacy Policy. Learn how our client-first BYOS architecture keeps 100% of your data inside your own Google Drive (drive.file scope) or local device."
        canonicalPath="/privacy"
      />

      <section className="pt-12 pb-14 bg-[#FAFAFA] border-b border-[#E4E4E7]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-[#ECFDF5] text-[#10B981] border border-[#A7F3D0]">
            <ShieldCheck className="w-3.5 h-3.5 text-[#10B981]" />
            <span>Client-First Data Custody</span>
          </div>

          <h1 className="text-3xl sm:text-4xl font-extrabold text-[#09090B]">
            Privacy Policy & OAuth Compliance
          </h1>

          <p className="text-xs text-[#71717A]">
            Effective Date: March 2026 · Website: https://getkestrelcrm.com
          </p>
        </div>
      </section>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <article className="prose prose-sm max-w-none space-y-8 text-xs sm:text-sm text-[#3F3F46] leading-relaxed">
          <section className="space-y-3">
            <h2 className="text-lg font-bold text-[#09090B]">1. Fundamental Architecture & Core Commitment</h2>
            <p>
              Kestrel CRM (referred to as "Kestrel", "we", "us", or "our") is designed from first principles around <strong>Bring Your Own Storage (BYOS)</strong> and <strong>Bring Your Own Key (BYOK)</strong> architecture. Unlike conventional cloud CRM vendors that aggregate and host all customer data in shared multitenant databases, Kestrel CRM is a frontend-first application that operates directly within your web browser.
            </p>
            <p>
              We do not sell, rent, monetize, train artificial intelligence models on, or inspect your CRM contacts, deals, notes, quotes, or invoices.
            </p>
          </section>

          <section className="space-y-3 p-5 bg-[#F5F3FF] border border-[#DDD6FE] rounded-2xl">
            <h2 className="text-base font-bold text-[#180C2E] flex items-center gap-2">
              <Lock className="w-4 h-4 text-[#6D28D9]" />
              <span>2. Google API Services User Data Policy Compliance</span>
            </h2>
            <p className="text-xs text-[#180C2E]/80">
              When you choose Google Drive as your BYOS storage destination, Kestrel CRM connects directly to Google OAuth 2.0 endpoints from your browser.
            </p>
            <ul className="list-disc list-inside space-y-1 text-xs text-[#180C2E]/80">
              <li>
                <strong>Requested Scopes:</strong> We strictly request only the <code>https://www.googleapis.com/auth/drive.file</code> and/or <code>https://www.googleapis.com/auth/drive.appdata</code> scopes.
              </li>
              <li>
                <strong>Scope Limitation:</strong> These scopes permit Kestrel CRM to read, write, and create files <em>only within its own sandboxed application directory</em>. Kestrel CRM CANNOT view, open, modify, or delete your personal Google Docs, Sheets, Slides, Photos, or any unrelated files in your Drive.
              </li>
              <li>
                <strong>Limited Use Requirements:</strong> Kestrel CRM's use and transfer of information received from Google APIs to any other app adheres to the <a href="https://developers.google.com/terms/api-services-user-data-policy" target="_blank" rel="noopener noreferrer" className="underline font-semibold">Google API Services User Data Policy</a>, including the Limited Use requirements.
              </li>
              <li>
                <strong>Zero Human Review:</strong> No humans at Kestrel CRM ever read or inspect your Google Drive contents.
              </li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-bold text-[#09090B]">3. Information Collected & Storage Locations</h2>
            <p>
              Because Kestrel CRM executes locally in your browser:
            </p>
            <ul className="list-disc list-inside space-y-1.5 pl-2">
              <li>
                <strong>CRM Records (Contacts, Deals, Quotes):</strong> Persisted exclusively into your chosen BYOS provider (Google Drive AppFolder, Microsoft OneDrive, Dropbox, or your local machine disk). This data never traverses Kestrel CRM web servers.
              </li>
              <li>
                <strong>BYOK AI Keys:</strong> When you enter an API key for Google Gemini or OpenAI, the key is saved into your browser's private <code>localStorage</code>. Requests are dispatched directly from your browser to the respective AI provider's API endpoint without relaying through our servers.
              </li>
              <li>
                <strong>Account & License Tokens:</strong> When you purchase an upfront pass, our billing merchant (Stripe / LemonSqueezy) verifies payment and issues a cryptographic license pass token stored locally to unlock capabilities.
              </li>
              <li>
                <strong>Website Analytics:</strong> The marketing site (<code>getkestrelcrm.com</code>) does not deploy intrusive tracking cookies, third-party pixel aggregators, or cross-site user trackers.
              </li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-bold text-[#09090B]">4. Data Retention & Revocation</h2>
            <p>
              You maintain unilateral control over your data at all times. You can disconnect your Google Drive or cloud storage connector with one click in Kestrel CRM Settings, or directly from your <a href="https://myaccount.google.com/permissions" target="_blank" rel="noopener noreferrer" className="text-[#6D28D9] underline">Google Account Security page</a>. Revoking access halts all synchronization immediately without touching existing local copies.
            </p>
          </section>

          <section className="space-y-3 pt-4 border-t border-[#E4E4E7]">
            <h2 className="text-base font-bold text-[#09090B]">5. Contact Us Regarding Privacy</h2>
            <p>
              If you have inquiries regarding our architecture or compliance policies, contact our engineering team directly at{' '}
              <a href="mailto:support@getkestrelcrm.com" className="font-semibold text-[#6D28D9] underline">
                support@getkestrelcrm.com
              </a>.
            </p>
          </section>
        </article>
      </div>
    </div>
  );
};
