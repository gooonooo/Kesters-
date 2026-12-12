import React from 'react';
import { ArrowRight, CheckCircle2, Clock, HelpCircle, RefreshCw, ShieldCheck } from 'lucide-react';
import { SEOHead } from '../components/SEOHead';

export const RefundPolicyPage: React.FC = () => {
  return (
    <div className="w-full">
      <SEOHead
        title="14-Day Self-Serve Instant Refund Policy | Kestrel CRM"
        description="Kestrel CRM offers a 14-day self-serve instant refund guarantee on all upfront passes. No questions asked, one-click automated refund via customer billing portal."
        canonicalPath="/refund-policy"
      />

      <section className="pt-12 pb-14 bg-[#FAFAFA] border-b border-[#E4E4E7]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-[#ECFDF5] text-[#10B981] border border-[#A7F3D0]">
            <ShieldCheck className="w-3.5 h-3.5 text-[#10B981]" />
            <span>14-Day Self-Serve Instant Refund Guarantee</span>
          </div>

          <h1 className="text-3xl sm:text-4xl font-extrabold text-[#09090B]">
            14-Day Instant Refund Policy
          </h1>

          <p className="text-xs text-[#71717A]">
            Risk-free trial on every pass: 30-Day, 1-Year, 2-Year, 3-Year, and 4-Year.
          </p>
        </div>
      </section>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <article className="space-y-8 text-xs sm:text-sm text-[#3F3F46] leading-relaxed">
          {/* Executive Summary Box */}
          <div className="p-6 bg-[#180C2E] text-white rounded-2xl space-y-3">
            <h2 className="text-lg font-bold text-white flex items-center gap-2">
              <RefreshCw className="w-5 h-5 text-[#10B981]" />
              <span>Our Guarantee: Zero Hassle, Zero Questions</span>
            </h2>
            <p className="text-xs sm:text-sm text-white/80 leading-relaxed">
              If Kestrel CRM does not meet your expectations for any reason within 14 calendar days of your initial purchase, you are entitled to a full 100% refund. You do not need to speak to a sales representative or submit an argumentative support ticket—you can claim your refund yourself directly from your billing portal.
            </p>
          </div>

          {/* 3 Step Instructions */}
          <section className="space-y-4">
            <h2 className="text-lg font-bold text-[#09090B]">How to Claim Your Refund in 3 Steps</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="p-5 rounded-xl border border-[#E4E4E7] bg-[#FAFAFA] space-y-2">
                <span className="w-6 h-6 rounded-md bg-[#6D28D9] text-white font-mono text-xs font-bold flex items-center justify-center">
                  1
                </span>
                <h3 className="text-xs font-bold text-[#09090B]">Open Customer Billing Portal</h3>
                <p className="text-xs text-[#71717A]">
                  Inside Kestrel CRM, click Settings → Billing & License, or follow the receipt link sent to your email by Stripe / LemonSqueezy.
                </p>
              </div>

              <div className="p-5 rounded-xl border border-[#E4E4E7] bg-[#FAFAFA] space-y-2">
                <span className="w-6 h-6 rounded-md bg-[#6D28D9] text-white font-mono text-xs font-bold flex items-center justify-center">
                  2
                </span>
                <h3 className="text-xs font-bold text-[#09090B]">Click "Request Instant Refund"</h3>
                <p className="text-xs text-[#71717A]">
                  Locate your active pass invoice and click the "Request Instant Refund" button. No feedback form is required (optional comments only).
                </p>
              </div>

              <div className="p-5 rounded-xl border border-[#E4E4E7] bg-[#FAFAFA] space-y-2">
                <span className="w-6 h-6 rounded-md bg-[#6D28D9] text-white font-mono text-xs font-bold flex items-center justify-center">
                  3
                </span>
                <h3 className="text-xs font-bold text-[#09090B]">Immediate Automated Reversal</h3>
                <p className="text-xs text-[#71717A]">
                  The merchant immediately initiates the refund to your original payment method. Funds return to your bank in 3–5 business days.
                </p>
              </div>
            </div>
          </section>

          {/* FAQ Breakdown */}
          <section className="space-y-4 pt-4 border-t border-[#E4E4E7]">
            <h2 className="text-base font-bold text-[#09090B]">Frequently Asked Questions About Refunds</h2>

            <div className="space-y-3">
              <div className="p-4 bg-[#FAFAFA] border border-[#E4E4E7] rounded-xl space-y-1">
                <h3 className="text-xs font-bold text-[#09090B]">What happens to my CRM data when I refund?</h3>
                <p className="text-xs text-[#3F3F46]">
                  Because of our Bring Your Own Storage (BYOS) architecture, your data lives in your personal Google Drive, OneDrive, or local machine. Refunding revokes software license access, but Kestrel CRM never deletes files from your private cloud storage.
                </p>
              </div>

              <div className="p-4 bg-[#FAFAFA] border border-[#E4E4E7] rounded-xl space-y-1">
                <h3 className="text-xs font-bold text-[#09090B]">Does the refund apply to Extra Seat Add-On Packs?</h3>
                <p className="text-xs text-[#3F3F46]">
                  Yes. Extra seat add-on packs purchased within 14 days of the original pass or as part of a pass expansion are fully eligible for the same instant refund terms.
                </p>
              </div>

              <div className="p-4 bg-[#FAFAFA] border border-[#E4E4E7] rounded-xl space-y-1">
                <h3 className="text-xs font-bold text-[#09090B]">What if I have trouble accessing the portal?</h3>
                <p className="text-xs text-[#3F3F46]">
                  Simply email <a href="mailto:support@getkestrelcrm.com" className="font-semibold text-[#6D28D9] underline">support@getkestrelcrm.com</a> with your purchase email address and we will process the refund manually within 6 hours.
                </p>
              </div>
            </div>
          </section>
        </article>
      </div>
    </div>
  );
};
