import React from 'react';
import {
  ArrowRight,
  Check,
  Clock,
  Lock,
  Play,
  ShieldCheck,
  Sparkles,
  Users,
} from 'lucide-react';
import { SEOHead } from '../components/SEOHead';
import { IncludedInEveryPlanStrip } from '../components/IncludedInEveryPlanStrip';
import { PricingCardsGrid } from '../components/PricingCardsGrid';
import { KeyMetricsStrip } from '../components/KeyMetricsStrip';
import { Reveal } from '../components/Reveal';
import { CRM_APP_DEMO_URL, CRM_APP_URL, SEAT_PRICING } from '../config/pricing';

interface PricingPageProps {
  onNavigate: (path: string) => void;
}

export const PricingPage: React.FC<PricingPageProps> = () => {
  return (
    <div className="w-full">
      <SEOHead
        title="Pricing & Upfront Passes — Zero Auto-Renew Traps | Veylo CRM"
        description="Transparent upfront CRM passes for 30 Days, 1 Year, 2 Years, 3 Years, or 4 Years. Includes up to 100 staff seats and our 14-Day Self-Serve Instant Refund Guarantee."
        canonicalPath="/pricing"
      />

      {/* Header Banner */}
      <section className="pt-16 pb-20 veylo-hero-mesh border-b border-[#E4E4E7]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-5">
          <div className="veylo-aura-pill inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-mono font-semibold bg-[#FFFFFF] text-[#6D28D9] border border-[#DDD6FE]">
            <Lock className="w-3.5 h-3.5 text-[#10B981]" />
            <span>Honest, Transparent Upfront Licensing</span>
            <span aria-hidden="true">·</span>
            <span className="text-[#2563EB]">Beta Access</span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-[#09090B] leading-[1.08]">
            Pay Once for 1 to 4 Years. <br className="hidden sm:inline" />
            <span className="text-[#6D28D9]">Zero Auto-Renew Traps. Ever.</span>
          </h1>

          <p className="text-base sm:text-lg text-[#3F3F46] max-w-2xl mx-auto leading-relaxed">
            No unexpected credit card charges. No 60-day cancellation clauses. Choose the duration that fits your sales cycle and keep 100% data custody in your private cloud.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
            <a
              href={CRM_APP_DEMO_URL}
              className="veylo-aura-cta veylo-blue-glow w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-bold text-white bg-[#2563EB] hover:bg-[#1D4ED8] rounded-xl"
            >
              <Play className="w-4 h-4 fill-white" />
              <span>Start Free Demo</span>
            </a>
            <a
              href={CRM_APP_URL}
              className="veylo-aura-cta veylo-cta-glow w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-bold text-white bg-[#6D28D9] hover:bg-[#5B21B6] rounded-xl"
            >
              <span>Get Veylo CRM</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </section>

      {/* Main Pricing Grids */}
      <section className="py-20 bg-[#FFFFFF]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
          {/* Number Count Smooth Scroll Counters */}
          <Reveal>
            <KeyMetricsStrip />
          </Reveal>

          {/* Section A: Software Passes (30 Days to 4 Years) */}
          <div className="space-y-8">
            <Reveal>
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-[#E4E4E7]">
                <div>
                  <h2 className="text-2xl sm:text-3xl font-extrabold text-[#09090B]">
                    All Software Passes (30 Days to 4 Years)
                  </h2>
                  <p className="text-sm text-[#71717A] mt-1">
                    Transparent upfront licensing for solopreneurs, growing teams, and enterprises.
                  </p>
                </div>
                <span className="text-xs font-mono text-[#10B981] bg-[#ECFDF5] px-3 py-1.5 rounded-lg border border-[#A7F3D0] self-start sm:self-center">
                  14-Day Self-Serve Refund on 1–4 Yr Passes
                </span>
              </div>
            </Reveal>

            <PricingCardsGrid />

            {/* Included in Every Plan Shared Strip directly below the cards */}
            <IncludedInEveryPlanStrip className="mt-8" />
          </div>

          {/* Section C: Optional Extra Seat Add-On Breakdown (Informational Only) */}
          <Reveal>
            <div className="space-y-5 pt-4">
              <div className="pb-4 border-b border-[#E4E4E7]">
                <h2 className="text-2xl sm:text-3xl font-extrabold text-[#09090B]">
                  Optional Extra Seat Add-On Packs
                </h2>
                <p className="text-sm text-[#71717A] mt-1">
                  Need more capacity? Expand your active pass at any time. Extra seats attach directly to your existing pass.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {/* Multi-Year Passes Seat Pricing */}
                <div className="p-6 rounded-2xl bg-[#FAFAFA] border border-[#E4E4E7] space-y-2.5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs font-bold uppercase tracking-wider text-[#6D28D9] flex items-center gap-1.5">
                      <Users className="w-4 h-4" />
                      For All Multi-Year Passes (1–4 Years)
                    </span>
                    <span className="text-xs font-mono text-[#71717A]">One-time for active pass duration</span>
                  </div>
                  <div className="pt-1 text-sm sm:text-base font-semibold font-mono text-[#09090B]">
                    <span className="text-lg font-bold text-[#6D28D9]">${SEAT_PRICING.multiYear.single.toFixed(2)}</span> / seat{' '}
                    <span className="text-[#71717A]">·</span>{' '}
                    <span className="text-lg font-bold text-[#6D28D9]">5-pack ${SEAT_PRICING.multiYear.pack5.toFixed(2)}</span>{' '}
                    <span className="text-[#71717A]">·</span>{' '}
                    <span className="text-lg font-bold text-[#6D28D9]">10-pack ${SEAT_PRICING.multiYear.pack10.toFixed(2)}</span>
                  </div>
                  <p className="text-xs text-[#3F3F46]">
                    Pay once and keep extra seats active for your entire 1, 2, 3, or 4-year runway.
                  </p>
                </div>

                {/* 30-Day Pass Seat Pricing */}
                <div className="p-6 rounded-2xl bg-[#FAFAFA] border border-[#E4E4E7] space-y-2.5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs font-bold uppercase tracking-wider text-[#09090B] flex items-center gap-1.5">
                      <Clock className="w-4 h-4 text-[#2563EB]" />
                      For 30-Day Sprint Pass
                    </span>
                    <span className="text-xs font-mono text-[#71717A]">Valid for active 30-day cycle</span>
                  </div>
                  <div className="pt-1 text-sm sm:text-base font-semibold font-mono text-[#09090B]">
                    <span className="text-lg font-bold text-[#09090B]">${SEAT_PRICING.day30.single.toFixed(2)}</span> / seat{' '}
                    <span className="text-[#71717A]">·</span>{' '}
                    <span className="text-lg font-bold text-[#09090B]">5-pack ${SEAT_PRICING.day30.pack5.toFixed(2)}</span>{' '}
                    <span className="text-[#71717A]">·</span>{' '}
                    <span className="text-lg font-bold text-[#09090B]">10-pack ${SEAT_PRICING.day30.pack10.toFixed(2)}</span>
                  </div>
                  <p className="text-xs text-[#3F3F46]">
                    Low-cost sprint expansion for project teams and seasonal campaigns.
                  </p>
                </div>
              </div>

              {/* Helper Note */}
              <div className="p-4 bg-[#F5F3FF] border border-[#DDD6FE] rounded-xl text-xs sm:text-sm text-[#6D28D9] flex items-center gap-2.5">
                <Sparkles className="w-4 h-4 shrink-0 text-[#6D28D9]" />
                <span>
                  <strong>Need more seats later?</strong> Top up extra seat packs anytime directly inside your workspace Settings.
                </span>
              </div>
            </div>
          </Reveal>

          {/* Section D: 14-Day Self-Serve Instant Refund Guarantee Callout (App Navy Surface) */}
          <Reveal>
            <div className="p-8 sm:p-10 veylo-navy-surface text-white rounded-3xl space-y-6 shadow-lg">
              <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
                <div className="space-y-3">
                  <div className="veylo-aura-pill inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-white/10 text-[#93C5FD] border border-white/15">
                    <ShieldCheck className="w-4 h-4 text-[#10B981]" />
                    <span>14-Day Self-Serve Instant Refund Guarantee</span>
                  </div>
                  <h3 className="text-2xl sm:text-4xl font-extrabold text-white">
                    Zero Questions. Zero Awkward Calls. One-Click Refund.
                  </h3>
                  <p className="text-sm sm:text-base text-slate-300 max-w-2xl leading-relaxed">
                    Software should prove its value immediately. If Veylo CRM does not streamline your sales workflow within 14 days of a multi-year pass purchase, click "Request Instant Refund" in your billing portal.
                  </p>
                </div>

                <div className="shrink-0 p-5 rounded-2xl bg-white/5 border border-white/15 text-center space-y-1">
                  <span className="text-4xl font-mono font-bold text-[#10B981]">100%</span>
                  <p className="text-xs text-slate-200 font-semibold">Money-Back Guarantee</p>
                  <p className="text-[11px] text-slate-400">Self-serve in billing portal</p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-5 border-t border-white/10 text-xs sm:text-sm text-slate-200">
                <div className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-[#10B981] shrink-0 mt-0.5" />
                  <span>One-click self-serve refund—no support tickets required.</span>
                </div>
                <div className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-[#10B981] shrink-0 mt-0.5" />
                  <span>Your database stays safely inside your Google Drive or local disk.</span>
                </div>
                <div className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-[#10B981] shrink-0 mt-0.5" />
                  <span>Instant return to your original payment method.</span>
                </div>
              </div>

              <div className="pt-2 flex flex-wrap items-center gap-3">
                <a
                  href={CRM_APP_DEMO_URL}
                  className="veylo-aura-cta inline-flex items-center gap-2 px-6 py-3 text-sm font-bold text-white bg-[#2563EB] hover:bg-[#1D4ED8] rounded-xl"
                >
                  <Play className="w-4 h-4 fill-white" />
                  <span>Start Free Demo</span>
                </a>
                <a
                  href={CRM_APP_URL}
                  className="veylo-aura-cta inline-flex items-center gap-2 px-6 py-3 text-sm font-bold text-[#0F172A] bg-white hover:bg-[#F5F3FF] rounded-xl"
                >
                  <span>Get Veylo CRM</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
};
