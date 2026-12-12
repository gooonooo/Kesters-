import React from 'react';
import { RefreshCw, ShieldCheck } from 'lucide-react';
import { SEOHead } from '../components/SEOHead';
import { Reveal } from '../components/Reveal';

export const RefundPolicyPage: React.FC = () => {
  return (
    <div className="w-full">
      <SEOHead
        title="14-Day Self-Serve Instant Refund Policy | Veylo CRM"
        description="Veylo CRM offers a 14-day self-serve instant refund guarantee on all multi-year passes. No questions asked, one-click automated refund via customer billing portal."
        canonicalPath="/refund-policy"
      />

      <section className="pt-16 pb-16 veylo-hero-mesh border-b border-[#E4E4E7]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <div className="veylo-aura-pill inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-mono font-semibold bg-[#FFFFFF] text-[#10B981] border border-[#A7F3D0]">
            <ShieldCheck className="w-4 h-4" />
            <span>14-Day Self-Serve Instant Refund Guarantee</span>
          </div>

          <h1 className="text-4xl sm:text-5xl font-extrabold text-[#09090B]">
            14-Day Instant Refund Policy
          </h1>

          <p className="text-sm sm:text-base text-[#3F3F46]">
            Risk-free evaluation on all 1-Year, 2-Year, 3-Year, and 4-Year multi-year passes.
          </p>
        </div>
      </section>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <article className="space-y-10 text-sm sm:text-base text-[#3F3F46] leading-relaxed">
          {/* Executive Summary Box */}
          <Reveal>
            <div className="p-7 sm:p-9 veylo-navy-surface text-white rounded-2xl space-y-3 shadow-md">
              <h2 className="text-xl font-bold text-white flex items-center gap-2.5">
                <RefreshCw className="w-5 h-5 text-[#10B981]" />
                <span>Our Guarantee: Zero Hassle, Zero Questions</span>
              </h2>
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                If Veylo CRM does not meet your expectations for any reason within 14 calendar days of your multi-year pass purchase, you are entitled to a full 100% refund. You do not need to speak to a sales representative or submit an argumentative support ticket—you can claim your refund directly from your billing portal.
              </p>
            </div>
          </Reveal>

          {/* 3 Step Instructions */}
          <Reveal>
            <section className="space-y-5">
              <h2 className="text-xl font-bold text-[#09090B]">How to Claim Your Refund in 3 Steps</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                <div className="veylo-card p-6 rounded-2xl space-y-2.5">
                  <span className="w-7 h-7 rounded-lg bg-[#0F172A] text-white font-mono text-xs font-bold flex items-center justify-center">
                    1
                  </span>
                  <h3 className="text-base font-bold text-[#09090B]">Open Customer Billing Portal</h3>
                  <p className="text-sm text-[#3F3F46]">
                    Inside Veylo CRM, click Settings → Billing & License, or follow the receipt link sent to your email by Stripe / LemonSqueezy.
                  </p>
                </div>

                <div className="veylo-card p-6 rounded-2xl space-y-2.5">
                  <span className="w-7 h-7 rounded-lg bg-[#6D28D9] text-white font-mono text-xs font-bold flex items-center justify-center">
                    2
                  </span>
                  <h3 className="text-base font-bold text-[#09090B]">Click "Request Instant Refund"</h3>
                  <p className="text-sm text-[#3F3F46]">
                    Locate your active pass invoice and click the "Request Instant Refund" button. No lengthy forms required.
                  </p>
                </div>

                <div className="veylo-card p-6 rounded-2xl space-y-2.5">
                  <span className="w-7 h-7 rounded-lg bg-[#10B981] text-white font-mono text-xs font-bold flex items-center justify-center">
                    3
                  </span>
                  <h3 className="text-base font-bold text-[#09090B]">Immediate Automated Reversal</h3>
                  <p className="text-sm text-[#3F3F46]">
                    The payment processor immediately initiates the refund back to your original card. Funds arrive in 3–5 business days.
                  </p>
                </div>
              </div>
            </section>
          </Reveal>

          {/* FAQ Breakdown */}
          <Reveal>
            <section className="space-y-4 pt-6 border-t border-[#E4E4E7]">
              <h2 className="text-lg font-bold text-[#09090B]">Frequently Asked Questions About Refunds</h2>

              <div className="space-y-3.5">
                <div className="p-5 bg-[#FFFFFF] border border-[#E4E4E7] rounded-2xl space-y-1.5">
                  <h3 className="text-sm font-bold text-[#09090B]">What happens to my CRM data when I refund?</h3>
                  <p className="text-sm text-[#3F3F46]">
                    Because of our Bring Your Own Storage (BYOS) architecture, your data lives in your personal Google Drive, OneDrive, or local machine. Refunding pauses workspace access, and Veylo CRM never deletes files from your private cloud storage.
                  </p>
                </div>

                <div className="p-5 bg-[#FFFFFF] border border-[#E4E4E7] rounded-2xl space-y-1.5">
                  <h3 className="text-sm font-bold text-[#09090B]">Does the refund apply to Extra Seat Add-On Packs?</h3>
                  <p className="text-sm text-[#3F3F46]">
                    Yes. Extra seat add-on packs purchased within 14 days of an eligible multi-year pass are covered by the same instant refund terms. Note that short-term 30-Day Sprint Passes are non-refundable.
                  </p>
                </div>

                <div className="p-5 bg-[#FFFFFF] border border-[#E4E4E7] rounded-2xl space-y-1.5">
                  <h3 className="text-sm font-bold text-[#09090B]">What if I have trouble accessing the portal?</h3>
                  <p className="text-sm text-[#3F3F46]">
                    Simply email <a href="mailto:support@veylocrm.com" className="font-semibold text-[#6D28D9] underline">support@veylocrm.com</a> with your purchase email address and we will process the refund manually within 6 hours.
                  </p>
                </div>
              </div>
            </section>
          </Reveal>
        </article>
      </div>
    </div>
  );
};
