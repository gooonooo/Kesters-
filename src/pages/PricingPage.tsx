import React from 'react';
import {
  Check,
  Clock,
  Lock,
  ShieldCheck,
  Sparkles,
  Users,
} from 'lucide-react';
import { SEOHead } from '../components/SEOHead';
import { IncludedInEveryPlanStrip } from '../components/IncludedInEveryPlanStrip';
import { PricingCardsGrid } from '../components/PricingCardsGrid';
import { SEAT_PRICING } from '../config/pricing';

interface PricingPageProps {
  onNavigate: (path: string) => void;
}

export const PricingPage: React.FC<PricingPageProps> = () => {
  return (
    <div className="w-full">
      <SEOHead
        title="Pricing & Upfront Passes — Zero Auto-Renew Traps | Kestrel CRM"
        description="Transparent upfront CRM passes for 30 Days, 1 Year, 2 Years, 3 Years, or 4 Years. Includes up to 100 staff seats and our 14-Day Self-Serve Instant Refund Guarantee."
        canonicalPath="/pricing"
      />

      {/* Header Banner */}
      <section className="pt-12 pb-16 bg-[#FAFAFA] border-b border-[#E4E4E7]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-[#F5F3FF] text-[#6D28D9] border border-[#DDD6FE]">
            <Lock className="w-3.5 h-3.5 text-[#10B981]" />
            <span>Honest, Transparent Upfront Licensing</span>
          </div>

          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-[#09090B]">
            Pay Once for 1 to 4 Years. <br className="hidden sm:inline" />
            <span className="text-[#6D28D9]">Zero Auto-Renew Traps. Ever.</span>
          </h1>

          <p className="text-sm sm:text-base text-[#3F3F46] max-w-2xl mx-auto leading-relaxed">
            No unexpected credit card charges. No 60-day cancellation notice clauses. Choose the duration that fits your sales cycle and keep 100% data custody in your private cloud.
          </p>
        </div>
      </section>

      {/* Main Pricing Grids */}
      <section className="py-16 bg-[#FFFFFF]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          {/* Section A: Software Passes (30 Days to 4 Years) */}
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-[#E4E4E7]">
              <div>
                <h2 className="text-2xl font-bold text-[#09090B]">All Software Passes (30 Days to 4 Years)</h2>
                <p className="text-xs text-[#71717A] mt-0.5">
                  Transparent upfront licensing for solopreneurs, growing teams, and enterprises.
                </p>
              </div>
              <span className="text-xs font-mono text-[#10B981] bg-[#ECFDF5] px-2.5 py-1 rounded-md border border-[#A7F3D0]">
                14-Day Self-Serve Refund Included
              </span>
            </div>

            <PricingCardsGrid />

            {/* Included in Every Plan Shared Strip directly below the cards */}
            <IncludedInEveryPlanStrip className="mt-8" />
          </div>

          {/* Section C: Optional Extra Seat Add-On Breakdown (Clean, Compact, Informational Only) */}
          <div className="space-y-4 pt-6">
            <div className="pb-3 border-b border-[#E4E4E7]">
              <h2 className="text-2xl font-bold text-[#09090B]">Optional Extra Seat Add-On Packs</h2>
              <p className="text-xs text-[#71717A] mt-0.5">
                Need more capacity? Expand your active pass at any time. Extra seats attach directly to your existing pass.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Multi-Year Passes Seat Pricing */}
              <div className="p-5 rounded-2xl bg-[#FAFAFA] border border-[#E4E4E7] space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold uppercase tracking-wider text-[#6D28D9] flex items-center gap-1.5">
                    <Users className="w-3.5 h-3.5" />
                    For All Multi-Year Passes (1–4 Years)
                  </span>
                  <span className="text-[10px] font-mono text-[#71717A]">One-time for active pass duration</span>
                </div>
                <div className="pt-1 text-sm font-semibold font-mono text-[#09090B]">
                  <span className="text-base font-bold text-[#6D28D9]">${SEAT_PRICING.multiYear.single.toFixed(2)}</span> / seat{' '}
                  <span className="text-[#71717A]">·</span>{' '}
                  <span className="text-base font-bold text-[#6D28D9]">5-pack ${SEAT_PRICING.multiYear.pack5.toFixed(2)}</span>{' '}
                  <span className="text-[#71717A]">·</span>{' '}
                  <span className="text-base font-bold text-[#6D28D9]">10-pack ${SEAT_PRICING.multiYear.pack10.toFixed(2)}</span>
                </div>
                <p className="text-[11px] text-[#71717A]">
                  Pay once and keep seats active for your entire 1, 2, 3, or 4-year runway.
                </p>
              </div>

              {/* 30-Day Pass Seat Pricing */}
              <div className="p-5 rounded-2xl bg-[#FAFAFA] border border-[#E4E4E7] space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold uppercase tracking-wider text-[#09090B] flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5 text-[#71717A]" />
                    For 30-Day Sprint Pass
                  </span>
                  <span className="text-[10px] font-mono text-[#71717A]">Valid for active 30-day cycle</span>
                </div>
                <div className="pt-1 text-sm font-semibold font-mono text-[#09090B]">
                  <span className="text-base font-bold text-[#09090B]">${SEAT_PRICING.day30.single.toFixed(2)}</span> / seat{' '}
                  <span className="text-[#71717A]">·</span>{' '}
                  <span className="text-base font-bold text-[#09090B]">5-pack ${SEAT_PRICING.day30.pack5.toFixed(2)}</span>{' '}
                  <span className="text-[#71717A]">·</span>{' '}
                  <span className="text-base font-bold text-[#09090B]">10-pack ${SEAT_PRICING.day30.pack10.toFixed(2)}</span>
                </div>
                <p className="text-[11px] text-[#71717A]">
                  Low-cost sprint expansion for project teams and seasonal campaigns.
                </p>
              </div>
            </div>

            {/* Helper Note */}
            <div className="p-3 bg-[#F5F3FF] border border-[#DDD6FE] rounded-xl text-xs text-[#6D28D9] flex items-center gap-2">
              <Sparkles className="w-4 h-4 shrink-0 text-[#6D28D9]" />
              <span>
                <strong>Need more seats later?</strong> Top up extra seat packs anytime directly inside your workspace Settings.
              </span>
            </div>
          </div>

          {/* Section D: 14-Day Self-Serve Instant Refund Guarantee Callout */}
          <div className="p-8 bg-[#180C2E] text-white rounded-2xl space-y-6">
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
              <div className="space-y-2">
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-white/10 text-[#DDD6FE] border border-white/20">
                  <ShieldCheck className="w-4 h-4 text-[#10B981]" />
                  <span>14-Day Self-Serve Instant Refund Guarantee</span>
                </div>
                <h3 className="text-2xl sm:text-3xl font-extrabold text-white">
                  Zero Questions. Zero Awkward Calls. One-Click Refund.
                </h3>
                <p className="text-xs sm:text-sm text-white/70 max-w-2xl leading-relaxed">
                  We believe software should prove its value immediately. If Kestrel CRM does not streamline your sales operations within 14 days of purchase, click "Request Instant Refund" in your billing portal for an immediate automated reversal.
                </p>
              </div>

              <div className="shrink-0 p-4 rounded-xl bg-white/5 border border-white/10 text-center space-y-1">
                <span className="text-3xl font-mono font-bold text-[#10B981]">100%</span>
                <p className="text-xs text-white/80">Money-Back Guarantee</p>
                <p className="text-[10px] text-white/50">Automatic via Stripe / LemonSqueezy</p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 border-t border-white/10 text-xs text-white/80">
              <div className="flex items-start gap-2">
                <Check className="w-4 h-4 text-[#10B981] shrink-0 mt-0.5" />
                <span>Self-serve button in your billing portal—no support tickets required.</span>
              </div>
              <div className="flex items-start gap-2">
                <Check className="w-4 h-4 text-[#10B981] shrink-0 mt-0.5" />
                <span>Your CRM database remains in your Google Drive or local folder forever.</span>
              </div>
              <div className="flex items-start gap-2">
                <Check className="w-4 h-4 text-[#10B981] shrink-0 mt-0.5" />
                <span>Instant return to your original credit card or bank payment method.</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
