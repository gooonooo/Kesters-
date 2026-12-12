import React from 'react';
import { Lock, ShieldCheck } from 'lucide-react';
import { SEOHead } from '../components/SEOHead';

export const TermsPage: React.FC = () => {
  return (
    <div className="w-full">
      <SEOHead
        title="Terms of Service & Licensing Agreement | Kestrel CRM"
        description="Kestrel CRM Terms of Service. Clear, non-recurring upfront software licenses for 30 Days to 4 Years with zero auto-renew traps."
        canonicalPath="/terms"
      />

      <section className="pt-12 pb-14 bg-[#FAFAFA] border-b border-[#E4E4E7]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-[#F5F3FF] text-[#6D28D9] border border-[#DDD6FE]">
            <Lock className="w-3.5 h-3.5 text-[#6D28D9]" />
            <span>Honest Licensing Terms</span>
          </div>

          <h1 className="text-3xl sm:text-4xl font-extrabold text-[#09090B]">Terms of Service</h1>

          <p className="text-xs text-[#71717A]">Last Updated: March 2026 · Website: https://getkestrelcrm.com</p>
        </div>
      </section>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <article className="space-y-8 text-xs sm:text-sm text-[#3F3F46] leading-relaxed">
          <section className="space-y-3">
            <h2 className="text-lg font-bold text-[#09090B]">1. Overview & Acceptance of Terms</h2>
            <p>
              By accessing, browsing, or purchasing software passes through <strong>Kestrel CRM</strong> (getkestrelcrm.com or app.getkestrelcrm.com), you agree to be bound by these Terms of Service. If you do not agree to these terms, do not access or use the software.
            </p>
          </section>

          <section className="space-y-3 p-5 bg-[#FAFAFA] border border-[#E4E4E7] rounded-xl">
            <h2 className="text-base font-bold text-[#09090B] flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-[#10B981]" />
              <span>2. Upfront Licensing Model & Zero Auto-Renew Guarantee</span>
            </h2>
            <p>
              Kestrel CRM is distributed via upfront, non-recurring software passes (available in durations of 30 Days, 1 Year, 2 Years, 3 Years, or 4 Years).
            </p>
            <ul className="list-disc list-inside space-y-1 pl-2">
              <li>
                <strong>No Automatic Renewals:</strong> Your payment method will NEVER be charged automatically upon the expiration of your pass.
              </li>
              <li>
                <strong>Expiration Notice:</strong> We will provide an email reminder thirty (30) days prior to pass expiration inviting you to renew voluntarily.
              </li>
              <li>
                <strong>Data Preservation Post-Expiration:</strong> If you choose not to renew, your CRM data remains intact inside your personal Google Drive, OneDrive, Dropbox, or Local Folder. You retain full access to export your data in JSON and CSV formats at all times.
              </li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-bold text-[#09090B]">3. Staff Seat Allocations & Add-On Packs</h2>
            <p>
              Each pass grants license coverage for a specified number of simultaneous staff users (e.g. 5 staff for 30-Day, 3 staff for 1-Year, 10 staff for 2-Year, 30 staff for 3-Year, 100 staff for 4-Year). You may expand capacity at any time by purchasing Extra Seat Add-On Packs (+1, +5, or +10 seats). Extra seats attach to your existing pass duration.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-bold text-[#09090B]">4. Bring Your Own Storage & Infrastructure Custody</h2>
            <p>
              You acknowledge that Kestrel CRM operates client-side and interfaces with storage accounts owned and maintained by you. You are responsible for maintaining active credentials and appropriate storage quotas on your Google Drive, OneDrive, or Dropbox account. Kestrel CRM is not liable for data loss arising from external cloud provider outages or user-directed file deletions.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-bold text-[#09090B]">5. AI Providers & Direct Key Usage (BYOK)</h2>
            <p>
              AI features rely on API keys supplied directly by you (Google Gemini or OpenAI). Your interaction with AI models is subject to the terms of service of those respective AI providers. Kestrel CRM does not act as an AI broker and does not warranty AI output accuracy.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-bold text-[#09090B]">6. 14-Day Self-Serve Refund Policy</h2>
            <p>
              All pass purchases are covered by our 14-Day Self-Serve Instant Refund Policy as detailed at <a href="/refund-policy" className="text-[#6D28D9] underline font-semibold">getkestrelcrm.com/refund-policy</a>.
            </p>
          </section>

          <section className="space-y-3 pt-4 border-t border-[#E4E4E7]">
            <h2 className="text-base font-bold text-[#09090B]">7. Contact Information</h2>
            <p>
              Legal inquiries and licensing questions should be directed to{' '}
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
