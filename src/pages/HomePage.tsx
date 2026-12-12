import React, { useState } from 'react';
import {
  ArrowRight,
  Bot,
  Check,
  ChevronDown,
  Database,
  HardDrive,
  KeyRound,
  Lock,
  Play,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { SEOHead } from '../components/SEOHead';
import { IncludedInEveryPlanStrip } from '../components/IncludedInEveryPlanStrip';
import { PricingCardsGrid } from '../components/PricingCardsGrid';
import { CrmModeSwitcher } from '../components/interactive/CrmModeSwitcher';
import { RealProductShowcase } from '../components/RealProductShowcase';
import { DeckFlipShowcase } from '../components/DeckFlipShowcase';
import { KeyMetricsStrip } from '../components/KeyMetricsStrip';
import { Reveal } from '../components/Reveal';
import {
  ByokBridgeIllustration,
  ByosVaultIllustration,
  PayOncePassIllustration,
} from '../components/KestrelIllustrations';
import { COMPARISON_ROWS } from '../config/comparisonData';
import { FAQ_ITEMS } from '../config/faqData';
import { CRM_APP_DEMO_URL, CRM_APP_URL } from '../config/pricing';

interface HomePageProps {
  onNavigate: (path: string) => void;
}

export const HomePage: React.FC<HomePageProps> = ({ onNavigate }) => {
  const [openFaq, setOpenFaq] = useState<string | null>(FAQ_ITEMS[0].id);

  const handleNav = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    e.preventDefault();
    onNavigate(path);
  };

  return (
    <div className="w-full">
      <SEOHead
        title="Veylo CRM — The CRM You Pay For Once (1–4 Years Upfront)"
        description="The frontend-first CRM you pay for once—1 to 4 years upfront, zero auto-renew traps. Built with Simple & Complete Modes, BYOS cloud storage, and BYOK AI."
        canonicalPath="/"
      />

      {/* Hero Section */}
      <section className="relative overflow-hidden pt-14 pb-24 lg:pt-24 lg:pb-32 veylo-hero-mesh border-b border-[#E4E4E7]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-4xl mx-auto space-y-7">
            {/* Aura Pill Announcement Badge */}
            <div className="veylo-aura-pill inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full text-xs sm:text-sm font-semibold bg-[#FFFFFF] text-[#0F172A] border border-[#DDD6FE]">
              <span className="px-2 py-0.5 rounded-full bg-[#F5F3FF] text-[#6D28D9] font-mono text-[11px] font-bold">
                Beta · New Product
              </span>
              <span className="text-[#3F3F46]">1–4 Years Upfront · Zero Auto-Renew Traps</span>
            </div>

            {/* H1 Display Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-[#09090B] leading-[1.08]">
              The CRM You Pay For Once—
              <br className="hidden sm:inline" />
              <span className="text-[#6D28D9]">Own Your Pipeline & Storage.</span>
            </h1>

            {/* Concise Subheadline */}
            <p className="text-base sm:text-xl text-[#3F3F46] leading-relaxed max-w-2xl mx-auto">
              Switch effortlessly between <strong>Simple Mode</strong> and <strong>Complete Mode</strong>. Keep 100% of your data in your own cloud or disk with <strong>BYOS</strong>, and use zero-markup <strong>BYOK AI</strong>.
            </p>

            {/* Primary & Demo Aura CTAs */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 pt-2">
              <a
                href={CRM_APP_DEMO_URL}
                className="veylo-aura-cta veylo-blue-glow w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-4 text-sm sm:text-base font-bold text-white bg-[#2563EB] hover:bg-[#1D4ED8] rounded-xl shadow-md hover:shadow-lg"
              >
                <Play className="w-4 h-4 fill-white" />
                <span>Start Free Demo</span>
              </a>

              <a
                href={CRM_APP_URL}
                className="veylo-aura-cta veylo-cta-glow w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-4 text-sm sm:text-base font-bold text-white bg-[#6D28D9] hover:bg-[#5B21B6] rounded-xl shadow-md"
              >
                <span>Get Veylo CRM</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>

            {/* Clean Trust Points */}
            <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-2 pt-3 text-xs sm:text-sm text-[#3F3F46]">
              <span className="flex items-center gap-1.5">
                <Check className="w-4 h-4 text-[#10B981]" />
                14-Day Self-Serve Refund
              </span>
              <span className="flex items-center gap-1.5">
                <Check className="w-4 h-4 text-[#10B981]" />
                Up to 100 Staff Included
              </span>
              <span className="flex items-center gap-1.5">
                <Check className="w-4 h-4 text-[#10B981]" />
                Zero Monthly Per-Seat Billing
              </span>
            </div>
          </div>

          {/* Browser-Frame Mockup with Real Screenshots & Switch On Toggle */}
          <div className="mt-16 max-w-6xl mx-auto">
            <div className="p-3 sm:p-5 bg-[#FFFFFF] border border-[#E4E4E7] rounded-3xl shadow-xl">
              <CrmModeSwitcher />
            </div>
          </div>
        </div>
      </section>

      {/* Number Count Scroll Metrics Band */}
      <section className="py-14 bg-[#FAFAFA] border-b border-[#E4E4E7]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <KeyMetricsStrip />
          </Reveal>
        </div>
      </section>

      {/* How It Works in 3 Steps */}
      <section className="py-24 bg-[#FFFFFF] border-b border-[#E4E4E7]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
          <Reveal>
            <div className="text-center max-w-3xl mx-auto space-y-3">
              <span className="text-xs font-bold uppercase tracking-wider text-[#2563EB]">
                How It Works
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-[#09090B]">
                Up and Running in Under 5 Minutes
              </h2>
              <p className="text-base sm:text-lg text-[#3F3F46]">
                Three straightforward steps—zero server setup, zero credit card traps.
              </p>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Reveal delayMs={0}>
              <div className="veylo-card rounded-2xl p-8 h-full flex flex-col justify-between space-y-6">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-mono font-bold text-[#2563EB]">01. Connect</span>
                    <div className="w-11 h-11 rounded-xl bg-[#EFF6FF] border border-[#BFDBFE] flex items-center justify-center text-[#2563EB]">
                      <HardDrive className="w-5 h-5" />
                    </div>
                  </div>
                  <h3 className="text-xl font-bold text-[#09090B]">Pick Your Mode & Storage</h3>
                  <p className="text-sm sm:text-base text-[#3F3F46] leading-relaxed">
                    Launch Veylo in Simple or Complete Mode and connect your personal Google Drive, OneDrive, Dropbox, or Local Folder in one click.
                  </p>
                </div>
                <span className="text-xs font-mono text-[#10B981]">Step 1 · 60 Seconds</span>
              </div>
            </Reveal>

            <Reveal delayMs={80}>
              <div className="veylo-card rounded-2xl p-8 h-full flex flex-col justify-between space-y-6">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-mono font-bold text-[#6D28D9]">02. Configure</span>
                    <div className="w-11 h-11 rounded-xl bg-[#F5F3FF] border border-[#DDD6FE] flex items-center justify-center text-[#6D28D9]">
                      <KeyRound className="w-5 h-5" />
                    </div>
                  </div>
                  <h3 className="text-xl font-bold text-[#09090B]">Add AI Key & Email Relay</h3>
                  <p className="text-sm sm:text-base text-[#3F3F46] leading-relaxed">
                    Optionally paste your free Gemini or OpenAI key for AI copilot drafts, and connect Gmail, Outlook, or custom SMTP for zero-fee outreach.
                  </p>
                </div>
                <span className="text-xs font-mono text-[#6D28D9]">Step 2 · Zero Markup</span>
              </div>
            </Reveal>

            <Reveal delayMs={160}>
              <div className="veylo-card rounded-2xl p-8 h-full flex flex-col justify-between space-y-6">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-mono font-bold text-[#10B981]">03. Own</span>
                    <div className="w-11 h-11 rounded-xl bg-[#ECFDF5] border border-[#A7F3D0] flex items-center justify-center text-[#10B981]">
                      <ShieldCheck className="w-5 h-5" />
                    </div>
                  </div>
                  <h3 className="text-xl font-bold text-[#09090B]">Pay Once & Close Deals</h3>
                  <p className="text-sm sm:text-base text-[#3F3F46] leading-relaxed">
                    Choose a 30-Day or 1–4 Year Pass with zero auto-renewals. Invite your included staff seats and keep 100% database ownership forever.
                  </p>
                </div>
                <span className="text-xs font-mono text-[#10B981]">Step 3 · Zero Lock-In</span>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Dual-Mode Real Product Showcase (Live App Screenshots) */}
      <section className="py-24 bg-[#FAFAFA] border-b border-[#E4E4E7]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
          <Reveal>
            <RealProductShowcase />
          </Reveal>

          {/* 3D Interactive Deck Flip Stacked Preview Cards */}
          <Reveal>
            <div className="pt-8 border-t border-[#E4E4E7]">
              <DeckFlipShowcase />
            </div>
          </Reveal>
        </div>
      </section>

      {/* 3-Card Architectural Permanence Grid with Custom SVG Illustrations */}
      <section className="py-24 bg-[#FFFFFF] border-b border-[#E4E4E7]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="text-center max-w-3xl mx-auto mb-14 space-y-3">
              <span className="text-xs font-bold uppercase tracking-wider text-[#6D28D9]">
                Architectural Permanence
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-[#09090B]">
                Why BYOS + BYOK Means We’re Here Forever
              </h2>
              <p className="text-base sm:text-lg text-[#3F3F46]">
                By separating the interface from your storage and AI keys, Veylo eliminates per-user server taxes and shutdown risk.
              </p>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Reveal delayMs={0}>
              <div className="veylo-card rounded-2xl p-7 h-full flex flex-col justify-between space-y-6">
                <div className="space-y-5">
                  <ByosVaultIllustration />
                  <div className="flex items-center gap-2.5 text-[#10B981]">
                    <Database className="w-5 h-5" />
                    <span className="text-xs font-bold uppercase tracking-wider">Data Custody</span>
                  </div>
                  <h3 className="text-xl font-bold text-[#09090B]">Bring Your Own Storage (BYOS)</h3>
                  <p className="text-sm sm:text-base text-[#3F3F46] leading-relaxed">
                    Contacts, deals, and quotes write directly to your personal Google Drive, OneDrive, Dropbox, or Local Folder—never our servers.
                  </p>
                </div>
                <div className="pt-4 border-t border-[#E4E4E7] text-xs font-mono text-[#10B981] flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4" />
                  <span>Zero Shutdown Anxiety</span>
                </div>
              </div>
            </Reveal>

            <Reveal delayMs={80}>
              <div className="veylo-card rounded-2xl p-7 h-full flex flex-col justify-between space-y-6">
                <div className="space-y-5">
                  <ByokBridgeIllustration />
                  <div className="flex items-center gap-2.5 text-[#6D28D9]">
                    <Bot className="w-5 h-5" />
                    <span className="text-xs font-bold uppercase tracking-wider">Zero AI Markup</span>
                  </div>
                  <h3 className="text-xl font-bold text-[#09090B]">Bring Your Own Key (BYOK) AI</h3>
                  <p className="text-sm sm:text-base text-[#3F3F46] leading-relaxed">
                    Plug in your free Google Gemini Flash or OpenAI key for deal summaries and draft follow-ups at direct cost with zero markups.
                  </p>
                </div>
                <div className="pt-4 border-t border-[#E4E4E7] text-xs font-mono text-[#6D28D9] flex items-center gap-1.5">
                  <Sparkles className="w-4 h-4" />
                  <span>No Monthly AI Add-On Tiers</span>
                </div>
              </div>
            </Reveal>

            <Reveal delayMs={160}>
              <div className="veylo-card rounded-2xl p-7 h-full flex flex-col justify-between space-y-6">
                <div className="space-y-5">
                  <PayOncePassIllustration />
                  <div className="flex items-center gap-2.5 text-[#0F172A]">
                    <Lock className="w-5 h-5" />
                    <span className="text-xs font-bold uppercase tracking-wider">Honest Licensing</span>
                  </div>
                  <h3 className="text-xl font-bold text-[#09090B]">Zero Auto-Renew Traps</h3>
                  <p className="text-sm sm:text-base text-[#3F3F46] leading-relaxed">
                    Buy a 30-Day or 1–4 Year Pass upfront. If you choose not to renew, workspace access pauses until you top up—and because every record already lives in your own Drive, OneDrive, Dropbox, or Local Folder, your data is always in your hands.
                  </p>
                </div>
                <div className="pt-4 border-t border-[#E4E4E7] text-xs font-mono text-[#0F172A] flex items-center gap-1.5">
                  <Lock className="w-4 h-4" />
                  <span>Non-Recurring · Pay Once</span>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Competitor Comparison Table vs HubSpot & Salesforce */}
      <section className="py-24 bg-[#FAFAFA] border-b border-[#E4E4E7]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
              <span className="text-xs font-bold uppercase tracking-wider text-[#6D28D9]">Fair Comparison</span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-[#09090B]">
                Veylo CRM vs. Legacy Cloud Titans
              </h2>
              <p className="text-base sm:text-lg text-[#3F3F46]">
                Escape the per-user monthly billing treadmill while keeping full control of your customer records.
              </p>
            </div>
          </Reveal>

          <Reveal>
            <div className="overflow-x-auto border border-[#E4E4E7] rounded-2xl shadow-sm bg-[#FFFFFF]">
              <table className="w-full text-left text-sm min-w-[720px]">
                <thead className="bg-[#0F172A] text-white">
                  <tr>
                    <th className="py-4 px-5 font-bold w-1/4">Capability / Dimension</th>
                    <th className="py-4 px-5 font-bold text-[#93C5FD] bg-[#1E293B] w-1/4">
                      Veylo CRM (Pay Once)
                    </th>
                    <th className="py-4 px-5 font-bold text-slate-300 w-1/4">HubSpot CRM</th>
                    <th className="py-4 px-5 font-bold text-slate-300 w-1/4">Salesforce</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E4E4E7]">
                  {COMPARISON_ROWS.map((row, idx) => (
                    <tr key={idx} className="hover:bg-[#FAFAFA] transition-colors">
                      <td className="py-4 px-5 font-semibold text-[#09090B]">
                        <div>{row.feature}</div>
                        <div className="text-xs text-[#71717A] font-normal mt-0.5">{row.explanation}</div>
                      </td>
                      <td className="py-4 px-5 font-bold text-[#10B981] bg-[#ECFDF5]/40">
                        {row.veylo}
                      </td>
                      <td className="py-4 px-5 text-[#3F3F46]">{row.hubspot}</td>
                      <td className="py-4 px-5 text-[#3F3F46]">{row.salesforce}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Pricing Section (5 Decluttered Passes + Seat Sub-Note + Shared Core Strip) */}
      <section className="py-24 bg-[#FFFFFF] border-b border-[#E4E4E7]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <Reveal>
            <div className="text-center max-w-3xl mx-auto space-y-3">
              <span className="text-xs font-bold uppercase tracking-wider text-[#6D28D9]">Simple Upfront Value</span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-[#09090B]">
                Pay Once for 1 to 4 Years. Zero Auto-Renew Traps.
              </h2>
              <p className="text-base sm:text-lg text-[#3F3F46]">
                Choose the duration that fits your runway. All 34 CRM capabilities are included on every pass.
              </p>
            </div>
          </Reveal>

          <PricingCardsGrid variant="home" />

          <p className="text-xs sm:text-sm text-[#71717A] text-center">
            Need additional team seats? Customize your exact staff count at checkout or see full add-on details on our{' '}
            <a
              href="/pricing"
              onClick={(e) => handleNav(e, '/pricing')}
              className="font-semibold text-[#6D28D9] hover:underline"
            >
              Pricing page
            </a>
            .
          </p>

          <IncludedInEveryPlanStrip className="mt-6" />

          <div className="pt-4 text-center space-y-3">
            <a
              href="/pricing"
              onClick={(e) => handleNav(e, '/pricing')}
              className="veylo-aura-cta inline-flex items-center justify-center gap-2 px-7 py-4 text-sm font-bold text-white bg-[#6D28D9] hover:bg-[#5B21B6] rounded-xl shadow-md"
            >
              <span>Explore Full Pricing & Optional Seat Add-Ons</span>
              <ArrowRight className="w-4 h-4" />
            </a>
            <p className="text-xs text-[#71717A]">
              14-Day Self-Serve Instant Refund Guarantee on all multi-year passes.
            </p>
          </div>
        </div>
      </section>

      {/* Short Founder Story (~80 words) — Honest, Humble, No Fake Claims */}
      <section className="py-24 bg-[#FAFAFA] border-b border-[#E4E4E7]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="veylo-card rounded-2xl p-8 sm:p-12 space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-[#E4E4E7]">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-[#0F172A] text-white flex items-center justify-center font-extrabold text-lg border border-[#2563EB]/40 shrink-0">
                    AR
                  </div>
                  <div>
                    <span className="text-xs font-mono uppercase tracking-wider text-[#2563EB] font-bold">
                      Note from the Founder
                    </span>
                    <h2 className="text-xl sm:text-2xl font-bold text-[#09090B]">
                      Alan Ricky Martin · Robotics Engineer
                    </h2>
                  </div>
                </div>
                <a
                  href="/about"
                  onClick={(e) => handleNav(e, '/about')}
                  className="text-xs sm:text-sm font-bold text-[#6D28D9] hover:underline whitespace-nowrap shrink-0"
                >
                  Read Full Story →
                </a>
              </div>

              <p className="text-base sm:text-lg text-[#3F3F46] leading-relaxed">
                Hi, I’m Alan Ricky Martin, a robotics engineer. When I started learning CRM tools for a job, I hit walls everywhere—every platform either capped basic features or locked essential tools behind expensive tiers. I couldn’t find everything I needed in one honest place, so I built Veylo CRM myself. I’ve always dreamed of building a company and failed many times along the way, but this time I truly believe I got it right. Thank you for trying Veylo CRM.
              </p>

              <div className="pt-2 flex flex-wrap items-center gap-4">
                <a
                  href={CRM_APP_DEMO_URL}
                  className="veylo-aura-cta inline-flex items-center gap-2 px-6 py-3 text-sm font-bold text-white bg-[#2563EB] hover:bg-[#1D4ED8] rounded-xl shadow-sm"
                >
                  <Play className="w-4 h-4 fill-white" />
                  <span>Start Free Demo</span>
                </a>
                <a
                  href="/about"
                  onClick={(e) => handleNav(e, '/about')}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#3F3F46] hover:text-[#09090B]"
                >
                  <span>About Veylo CRM</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* FAQ Accordion */}
      <section className="py-24 bg-[#FFFFFF]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="text-center mb-12 space-y-2">
              <span className="text-xs font-bold uppercase tracking-wider text-[#6D28D9]">Clarity & Answers</span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-[#09090B]">Frequently Asked Questions</h2>
              <p className="text-base text-[#71717A]">
                Everything you need to know about our licensing, storage custody, and refund policy.
              </p>
            </div>
          </Reveal>

          <div className="space-y-3.5">
            {FAQ_ITEMS.map((item) => {
              const isOpen = openFaq === item.id;
              return (
                <div
                  key={item.id}
                  className="border border-[#E4E4E7] rounded-2xl overflow-hidden transition-all bg-[#FFFFFF] hover:border-[#DDD6FE]"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : item.id)}
                    className="w-full flex items-center justify-between p-5 sm:p-6 text-left font-bold text-base sm:text-lg text-[#09090B] hover:text-[#6D28D9] transition-colors gap-4"
                  >
                    <span>{item.question}</span>
                    <ChevronDown
                      className={`w-5 h-5 text-[#71717A] shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-[#6D28D9]' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-5 sm:px-6 pb-6 pt-1 text-sm sm:text-base text-[#3F3F46] leading-relaxed border-t border-[#FAFAFA]">
                      {item.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Bottom Navy Conversion Banner (Seamless into Navy Footer) */}
      <section className="py-20 veylo-navy-surface text-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <Reveal>
            <div className="space-y-6">
              <div className="veylo-aura-pill inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold bg-white/10 text-[#93C5FD] border border-white/15">
                <ShieldCheck className="w-4 h-4 text-[#10B981]" />
                <span>14-Day Self-Serve Instant Refund Guarantee</span>
              </div>

              <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
                Take Back Control of Your Sales Pipeline Today.
              </h2>

              <p className="text-base sm:text-lg text-slate-300 max-w-2xl mx-auto">
                No monthly seat invoices. No vendor shutdown risk. Just honest sales software you pay for once.
              </p>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 pt-2">
                <a
                  href={CRM_APP_DEMO_URL}
                  className="veylo-aura-cta w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-4 text-sm sm:text-base font-bold text-white bg-[#2563EB] hover:bg-[#1D4ED8] rounded-xl shadow-md"
                >
                  <Play className="w-4 h-4 fill-white" />
                  <span>Start Free Demo</span>
                </a>

                <a
                  href={CRM_APP_URL}
                  className="veylo-aura-cta w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-4 text-sm sm:text-base font-bold text-[#0F172A] bg-[#FFFFFF] hover:bg-[#F5F3FF] rounded-xl shadow-md"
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
