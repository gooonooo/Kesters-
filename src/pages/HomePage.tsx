import React, { useState } from 'react';
import {
  ArrowRight,
  Bot,
  Check,
  ChevronDown,
  Database,
  FileText,
  HardDrive,
  Kanban,
  Layers,
  Lock,
  MessageSquare,
  Play,
  ShieldCheck,
  Sparkles,
  Users,
} from 'lucide-react';
import { SEOHead } from '../components/SEOHead';
import { IncludedInEveryPlanStrip } from '../components/IncludedInEveryPlanStrip';
import { PricingCardsGrid } from '../components/PricingCardsGrid';
import { CrmModeSwitcher } from '../components/interactive/CrmModeSwitcher';
import { COMPARISON_ROWS } from '../config/comparisonData';
import { FAQ_ITEMS } from '../config/faqData';
import { CRM_APP_DEMO_URL, CRM_APP_URL } from '../config/pricing';

interface HomePageProps {
  onNavigate: (path: string) => void;
}

export const HomePage: React.FC<HomePageProps> = ({ onNavigate }) => {
  const [openFaq, setOpenFaq] = useState<string | null>(FAQ_ITEMS[0].id);
  const [activeFeatureTab, setActiveFeatureTab] = useState<'kanban' | 'quotes' | 'byos' | 'byok'>('kanban');

  const handleNav = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    e.preventDefault();
    onNavigate(path);
  };

  return (
    <div className="w-full">
      <SEOHead
        title="Kestrel CRM — The CRM You Pay For Once (1–4 Years Upfront)"
        description="The frontend-first CRM you pay for once—1 to 4 years upfront, zero auto-renew traps. Built with Simple & Complete Modes, BYOS cloud storage, and BYOK AI."
        canonicalPath="/"
      />

      {/* Hero Section */}
      <section className="relative overflow-hidden pt-12 pb-20 lg:pt-20 lg:pb-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-4xl mx-auto space-y-6">
            {/* Trust Pill / Kicker */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold bg-[#F5F3FF] text-[#6D28D9] border border-[#DDD6FE]">
              <ShieldCheck className="w-4 h-4 text-[#10B981]" />
              <span>1 to 4 Years Upfront · Zero Auto-Renew Traps · 100% Data Sovereignty</span>
            </div>

            {/* H1 Display Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-[#09090B] leading-[1.1]">
              The CRM You Pay For Once—
              <br className="hidden sm:inline" />
              <span className="text-[#6D28D9]">1 to 4 Years Upfront</span>, Zero Auto-Renew Traps.
            </h1>

            {/* Subheadline */}
            <p className="text-base sm:text-lg text-[#3F3F46] leading-relaxed max-w-2xl mx-auto">
              Choose between <strong>Simple Mode</strong> for lightning-fast deal closing and <strong>Complete Mode</strong> for enterprise pipeline operations. Store 100% of your data in your own <strong>Google Drive, OneDrive, Dropbox, or Local Folder</strong> with zero vendor shutdown anxiety, and power sales summaries with <strong>zero-markup BYOK AI</strong>.
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
              <a
                href={CRM_APP_URL}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-bold text-white bg-[#6D28D9] hover:bg-[#5B21B6] rounded-xl transition-all shadow-md hover:shadow-lg kestrel-cta-glow"
              >
                <span>Get Started Upfront</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <a
                href={CRM_APP_DEMO_URL}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold text-[#09090B] bg-[#FFFFFF] hover:bg-[#FAFAFA] border border-[#E4E4E7] rounded-xl transition-all shadow-xs"
              >
                <Play className="w-4 h-4 text-[#6D28D9] fill-[#6D28D9]" />
                <span>Try Live Demo</span>
              </a>
            </div>

            {/* Micro Trust Points */}
            <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 pt-4 text-xs text-[#71717A]">
              <span className="flex items-center gap-1.5">
                <Check className="w-3.5 h-3.5 text-[#10B981]" />
                14-Day Self-Serve Refund
              </span>
              <span className="flex items-center gap-1.5">
                <Check className="w-3.5 h-3.5 text-[#10B981]" />
                You + Up to 100 Staff Included
              </span>
              <span className="flex items-center gap-1.5">
                <Check className="w-3.5 h-3.5 text-[#10B981]" />
                Zero Per-User Monthly Billing
              </span>
            </div>
          </div>

          {/* Interactive CRM Mode Switcher Simulation (Above the Fold) */}
          <div className="mt-14 max-w-5xl mx-auto">
            <div className="p-2 sm:p-4 bg-[#FFFFFF] border border-[#E4E4E7] rounded-2xl shadow-xl">
              <CrmModeSwitcher />
            </div>
          </div>
        </div>
      </section>

      {/* 3-Card "Why BYOS + BYOK Means We're Here Forever" Trust Grid */}
      <section className="py-16 bg-[#FFFFFF] border-y border-[#E4E4E7]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="text-xs font-bold uppercase tracking-wider text-[#6D28D9]">Tactile Sovereignty</span>
            <h2 className="text-3xl font-extrabold text-[#09090B] mt-1">
              Why BYOS + BYOK Means We’re Here Forever
            </h2>
            <p className="text-sm text-[#71717A] mt-2">
              Traditional SaaS companies run proprietary databases that cost millions to maintain—forcing them to raise prices or shut down. Kestrel’s architectural separation gives you permanent software custody.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Card 1: BYOS Data Custody */}
            <div className="kestrel-card rounded-2xl p-6 flex flex-col justify-between">
              <div className="space-y-4">
                <div className="w-12 h-12 rounded-xl bg-[#ECFDF5] border border-[#A7F3D0] flex items-center justify-center text-[#10B981]">
                  <Database className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-[#09090B]">Bring Your Own Storage (BYOS)</h3>
                <p className="text-xs text-[#3F3F46] leading-relaxed">
                  Your contacts, pipeline deals, and quotes are written directly to your personal <strong>Google Drive AppFolder, Microsoft OneDrive, Dropbox, or a Local Hard Disk folder</strong>. Kestrel servers never hold your database.
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-[#E4E4E7] text-xs font-mono text-[#10B981] flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4" />
                <span>Zero Shutdown Anxiety</span>
              </div>
            </div>

            {/* Card 2: BYOK AI Without Markups */}
            <div className="kestrel-card rounded-2xl p-6 flex flex-col justify-between">
              <div className="space-y-4">
                <div className="w-12 h-12 rounded-xl bg-[#F5F3FF] border border-[#DDD6FE] flex items-center justify-center text-[#6D28D9]">
                  <Bot className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-[#09090B]">Bring Your Own Key (BYOK) AI</h3>
                <p className="text-xs text-[#3F3F46] leading-relaxed">
                  Connect your free or wholesale <strong>Google Gemini Flash</strong> or OpenAI key directly. Generate meeting summaries, sales objection scripts, and follow-up emails at true cost with zero per-seat markup.
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-[#E4E4E7] text-xs font-mono text-[#6D28D9] flex items-center gap-1.5">
                <Sparkles className="w-4 h-4" />
                <span>Zero AI Markups or Monthly Tiers</span>
              </div>
            </div>

            {/* Card 3: 1 to 4 Years Upfront */}
            <div className="kestrel-card rounded-2xl p-6 flex flex-col justify-between">
              <div className="space-y-4">
                <div className="w-12 h-12 rounded-xl bg-[#180C2E] text-white flex items-center justify-center">
                  <ShieldCheck className="w-6 h-6 text-[#DDD6FE]" />
                </div>
                <h3 className="text-lg font-bold text-[#09090B]">Zero Auto-Renew Traps</h3>
                <p className="text-xs text-[#3F3F46] leading-relaxed">
                  You purchase a 30-Day, 1-Year, 2-Year, 3-Year, or 4-Year Pass upfront. When your period ends, we notify you once. If you choose not to renew, CRM workspace access pauses until you top up a new pass—and because every record and file already lives inside your own Google Drive, OneDrive, Dropbox, or Local Folder, your data is always in your hands.
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-[#E4E4E7] text-xs font-mono text-[#180C2E] flex items-center gap-1.5">
                <Lock className="w-4 h-4" />
                <span>Non-Recurring · Pay Once</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive 4-Tab Feature Spotlight */}
      <section className="py-20 bg-[#FAFAFA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-10">
            <span className="text-xs font-bold uppercase tracking-wider text-[#6D28D9]">Tactile Command</span>
            <h2 className="text-3xl font-extrabold text-[#09090B] mt-1">
              Explore Core Capabilities in Real Time
            </h2>
            <p className="text-sm text-[#71717A] mt-2">
              Everything high-performing sales teams need to prospect, quote, close, and retain clients.
            </p>
          </div>

          {/* Feature Tabs */}
          <div className="flex flex-wrap items-center justify-center gap-2 mb-8">
            <button
              type="button"
              onClick={() => setActiveFeatureTab('kanban')}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                activeFeatureTab === 'kanban'
                  ? 'bg-[#6D28D9] text-white shadow-xs'
                  : 'bg-[#FFFFFF] text-[#3F3F46] hover:bg-[#F5F3FF] hover:text-[#6D28D9] border border-[#E4E4E7]'
              }`}
            >
              <Kanban className="w-3.5 h-3.5" />
              <span>Deal Kanban Pipeline</span>
            </button>

            <button
              type="button"
              onClick={() => setActiveFeatureTab('quotes')}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                activeFeatureTab === 'quotes'
                  ? 'bg-[#6D28D9] text-white shadow-xs'
                  : 'bg-[#FFFFFF] text-[#3F3F46] hover:bg-[#F5F3FF] hover:text-[#6D28D9] border border-[#E4E4E7]'
              }`}
            >
              <FileText className="w-3.5 h-3.5" />
              <span>Quotes & Invoices</span>
            </button>

            <button
              type="button"
              onClick={() => setActiveFeatureTab('byos')}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                activeFeatureTab === 'byos'
                  ? 'bg-[#6D28D9] text-white shadow-xs'
                  : 'bg-[#FFFFFF] text-[#3F3F46] hover:bg-[#F5F3FF] hover:text-[#6D28D9] border border-[#E4E4E7]'
              }`}
            >
              <Database className="w-3.5 h-3.5" />
              <span>BYOS Cloud Custody</span>
            </button>

            <button
              type="button"
              onClick={() => setActiveFeatureTab('byok')}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                activeFeatureTab === 'byok'
                  ? 'bg-[#6D28D9] text-white shadow-xs'
                  : 'bg-[#FFFFFF] text-[#3F3F46] hover:bg-[#F5F3FF] hover:text-[#6D28D9] border border-[#E4E4E7]'
              }`}
            >
              <Bot className="w-3.5 h-3.5" />
              <span>BYOK AI Copilot</span>
            </button>
          </div>

          {/* Tab Showcase Card */}
          <div className="max-w-4xl mx-auto bg-[#FFFFFF] border border-[#E4E4E7] rounded-2xl p-6 sm:p-8 shadow-sm">
            {activeFeatureTab === 'kanban' && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
                <div className="space-y-4">
                  <span className="text-xs font-bold uppercase tracking-wider text-[#6D28D9]">Pipeline Velocity</span>
                  <h3 className="text-2xl font-bold text-[#09090B]">Visual Pipeline with Drag-and-Drop Stages</h3>
                  <p className="text-xs text-[#3F3F46] leading-relaxed">
                    Track stage durations, calculate weighted pipeline forecasts, and identify stalling deals before they go cold. Move deals seamlessly from Discovery to Proposal, Negotiation, and Closed Won.
                  </p>
                  <ul className="space-y-2 text-xs text-[#3F3F46]">
                    <li className="flex items-center gap-2">
                      <Check className="w-3.5 h-3.5 text-[#10B981]" />
                      <span>Multiple distinct pipelines for inbound, outbound, and upsells</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <Check className="w-3.5 h-3.5 text-[#10B981]" />
                      <span>Deal stagnation flags and velocity alerts</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <Check className="w-3.5 h-3.5 text-[#10B981]" />
                      <span>Assign specific deals to included staff members</span>
                    </li>
                  </ul>
                  <a
                    href={CRM_APP_DEMO_URL}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-[#6D28D9] hover:text-[#5B21B6]"
                  >
                    <span>Test Full Kanban in Live Demo</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </a>
                </div>

                <div className="bg-[#FAFAFA] border border-[#E4E4E7] rounded-xl p-4 space-y-2">
                  <div className="flex items-center justify-between text-xs font-bold text-[#09090B] pb-2 border-b border-[#E4E4E7]">
                    <span>Negotiation Stage ($52,500 Total)</span>
                    <span className="text-[#6D28D9] font-mono text-[11px]">85% Win Probability</span>
                  </div>
                  <div className="bg-[#FFFFFF] p-2.5 rounded-lg border border-[#E4E4E7] space-y-1">
                    <div className="text-xs font-bold text-[#09090B]">Enterprise Platform Retainer</div>
                    <div className="text-[11px] text-[#71717A]">Apex Design Studio · $18,500</div>
                    <div className="text-[10px] text-[#10B981] font-medium">Stage Velocity: 4 days (Normal)</div>
                  </div>
                  <div className="bg-[#FFFFFF] p-2.5 rounded-lg border border-[#E4E4E7] space-y-1">
                    <div className="text-xs font-bold text-[#09090B]">Fleet Logistics Deployment</div>
                    <div className="text-[11px] text-[#71717A]">Vance Logistics Ltd · $34,000</div>
                    <div className="text-[10px] text-amber-600 font-medium">Stagnation Alert: 14 days without touch</div>
                  </div>
                </div>
              </div>
            )}

            {activeFeatureTab === 'quotes' && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
                <div className="space-y-4">
                  <span className="text-xs font-bold uppercase tracking-wider text-[#6D28D9]">Commercial Engine</span>
                  <h3 className="text-2xl font-bold text-[#09090B]">Multi-Currency Quotes & Invoices</h3>
                  <p className="text-xs text-[#3F3F46] leading-relaxed">
                    Stop paying for standalone invoicing software. Create clean PDF proposals with discount logic, sales taxes, and customer terms in USD, EUR, GBP, or CAD in seconds.
                  </p>
                  <ul className="space-y-2 text-xs text-[#3F3F46]">
                    <li className="flex items-center gap-2">
                      <Check className="w-3.5 h-3.5 text-[#10B981]" />
                      <span>One-click conversion from signed Quote to finalized Invoice</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <Check className="w-3.5 h-3.5 text-[#10B981]" />
                      <span>Centralized product & service SKU price book</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <Check className="w-3.5 h-3.5 text-[#10B981]" />
                      <span>Zero per-invoice surcharges or percentage fees</span>
                    </li>
                  </ul>
                  <a
                    href={CRM_APP_DEMO_URL}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-[#6D28D9] hover:text-[#5B21B6]"
                  >
                    <span>Test Quote Builder in Live Demo</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </a>
                </div>

                <div className="bg-[#FAFAFA] border border-[#E4E4E7] rounded-xl p-4 space-y-3 font-mono text-xs">
                  <div className="flex justify-between pb-2 border-b border-[#E4E4E7] text-[#09090B]">
                    <span>Quote #EST-2026-904</span>
                    <span className="text-[#10B981] font-bold">READY TO SIGN</span>
                  </div>
                  <div className="space-y-1 text-[#3F3F46]">
                    <div className="flex justify-between">
                      <span>• 3-Year Growing Co Pass (30 Seats)</span>
                      <span>$149.00</span>
                    </div>
                    <div className="flex justify-between">
                      <span>• CSV Database Onboarding Audit</span>
                      <span>$800.00</span>
                    </div>
                    <div className="flex justify-between text-[#71717A]">
                      <span>Tax (10%)</span>
                      <span>$94.90</span>
                    </div>
                  </div>
                  <div className="pt-2 border-t border-[#E4E4E7] flex justify-between font-bold text-sm text-[#6D28D9]">
                    <span>Total (USD)</span>
                    <span>$1,043.90</span>
                  </div>
                </div>
              </div>
            )}

            {activeFeatureTab === 'byos' && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
                <div className="space-y-4">
                  <span className="text-xs font-bold uppercase tracking-wider text-[#10B981]">Data Custody</span>
                  <h3 className="text-2xl font-bold text-[#09090B]">Google Drive, OneDrive, Dropbox & Local</h3>
                  <p className="text-xs text-[#3F3F46] leading-relaxed">
                    Connect your preferred cloud storage in 1 click. Kestrel uses isolated AppFolders and the minimal <code>drive.file</code> scope so your data stays 100% under your control.
                  </p>
                  <ul className="space-y-2 text-xs text-[#3F3F46]">
                    <li className="flex items-center gap-2">
                      <Check className="w-3.5 h-3.5 text-[#10B981]" />
                      <span>Google Drive AppFolder (drive.file scope only)</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <Check className="w-3.5 h-3.5 text-[#10B981]" />
                      <span>Microsoft OneDrive & SharePoint directory sync</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <Check className="w-3.5 h-3.5 text-[#10B981]" />
                      <span>Local hard drive storage via File System Access API</span>
                    </li>
                  </ul>
                  <a
                    href="/docs"
                    onClick={(e) => handleNav(e, '/docs')}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-[#6D28D9] hover:text-[#5B21B6]"
                  >
                    <span>Read BYOS Setup Guide</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </a>
                </div>

                <div className="bg-[#180C2E] text-white p-5 rounded-xl space-y-3 font-mono text-xs">
                  <div className="flex items-center justify-between text-[#DDD6FE]">
                    <span className="flex items-center gap-2">
                      <HardDrive className="w-4 h-4 text-[#10B981]" />
                      <span>Storage Connector Status</span>
                    </span>
                    <span className="text-[#10B981] font-bold">CONNECTED</span>
                  </div>
                  <div className="bg-white/10 p-3 rounded-lg space-y-1">
                    <p className="text-white/70 text-[11px]">Active Mount Path:</p>
                    <p className="text-[#DDD6FE] text-xs font-bold">GoogleDrive://AppFolder/kestrel_crm.db</p>
                    <p className="text-[10px] text-white/50 pt-1">Encryption: AES-GCM 256-bit client-side</p>
                  </div>
                  <p className="text-[11px] text-[#10B981]">✓ Zero vendor telemetry or database sync logs</p>
                </div>
              </div>
            )}

            {activeFeatureTab === 'byok' && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
                <div className="space-y-4">
                  <span className="text-xs font-bold uppercase tracking-wider text-[#6D28D9]">AI Sovereignty</span>
                  <h3 className="text-2xl font-bold text-[#09090B]">Bring Your Own Key AI Copilot</h3>
                  <p className="text-xs text-[#3F3F46] leading-relaxed">
                    Paste your personal Gemini or OpenAI key. Summarize long client calls, detect deal stagnation, and draft executive follow-ups without paying $50/user/mo AI subscriptions.
                  </p>
                  <ul className="space-y-2 text-xs text-[#3F3F46]">
                    <li className="flex items-center gap-2">
                      <Check className="w-3.5 h-3.5 text-[#10B981]" />
                      <span>Google Gemini 1.5/2.0 Flash (Massive free tier)</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <Check className="w-3.5 h-3.5 text-[#10B981]" />
                      <span>OpenAI GPT-4o and GPT-4o-mini compatibility</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <Check className="w-3.5 h-3.5 text-[#10B981]" />
                      <span>Zero data training or server logging</span>
                    </li>
                  </ul>
                  <a
                    href="/docs"
                    onClick={(e) => handleNav(e, '/docs')}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-[#6D28D9] hover:text-[#5B21B6]"
                  >
                    <span>Read Free Gemini Key Guide</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </a>
                </div>

                <div className="bg-[#FAFAFA] border border-[#DDD6FE] rounded-xl p-4 space-y-2">
                  <div className="flex items-center justify-between text-xs font-bold text-[#09090B]">
                    <span className="flex items-center gap-1.5 text-[#6D28D9]">
                      <Sparkles className="w-4 h-4" />
                      <span>AI Prompt Runner</span>
                    </span>
                    <span className="text-[10px] font-mono text-[#10B981] bg-[#ECFDF5] px-2 py-0.5 rounded border border-[#A7F3D0]">
                      Cost: $0.00 (Gemini Free)
                    </span>
                  </div>
                  <div className="bg-[#FFFFFF] p-3 rounded-lg border border-[#E4E4E7] text-xs text-[#3F3F46] italic">
                    "Detected: Vanguard Genomics has not replied in 5 days. Suggested action: Send executive summary addressing data sovereignty in their local folder."
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Competitor Comparison Table vs HubSpot & Salesforce */}
      <section className="py-20 bg-[#FFFFFF] border-t border-[#E4E4E7]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="text-xs font-bold uppercase tracking-wider text-[#6D28D9]">Fair Comparison</span>
            <h2 className="text-3xl font-extrabold text-[#09090B] mt-1">
              Kestrel CRM vs. Legacy Cloud Titans
            </h2>
            <p className="text-sm text-[#71717A] mt-2">
              See why modern teams are escaping the per-user monthly billing treadmill.
            </p>
          </div>

          <div className="overflow-x-auto border border-[#E4E4E7] rounded-2xl shadow-sm bg-[#FFFFFF]">
            <table className="w-full text-left text-xs min-w-[700px]">
              <thead className="bg-[#FAFAFA] text-[#09090B] border-b border-[#E4E4E7]">
                <tr>
                  <th className="py-4 px-4 font-bold text-sm w-1/4">Capability / Dimension</th>
                  <th className="py-4 px-4 font-bold text-sm text-[#6D28D9] bg-[#F5F3FF]/60 w-1/4">
                    Kestrel CRM (Pay Once)
                  </th>
                  <th className="py-4 px-4 font-bold text-sm text-[#71717A] w-1/4">HubSpot CRM</th>
                  <th className="py-4 px-4 font-bold text-sm text-[#71717A] w-1/4">Salesforce</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E4E4E7]">
                {COMPARISON_ROWS.map((row, idx) => (
                  <tr key={idx} className="hover:bg-[#FAFAFA]/40 transition-colors">
                    <td className="py-3.5 px-4 font-semibold text-[#09090B]">
                      <div>{row.feature}</div>
                      <div className="text-[11px] text-[#71717A] font-normal mt-0.5">{row.explanation}</div>
                    </td>
                    <td className="py-3.5 px-4 font-bold text-[#6D28D9] bg-[#F5F3FF]/30">
                      {row.kestrel}
                    </td>
                    <td className="py-3.5 px-4 text-[#3F3F46]">{row.hubspot}</td>
                    <td className="py-3.5 px-4 text-[#3F3F46]">{row.salesforce}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Pricing Section (5 Decluttered Passes + Core Features Strip) */}
      <section className="py-20 bg-[#FAFAFA] border-t border-[#E4E4E7]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="text-center max-w-3xl mx-auto">
            <span className="text-xs font-bold uppercase tracking-wider text-[#6D28D9]">Simple Upfront Value</span>
            <h2 className="text-3xl font-extrabold text-[#09090B] mt-1">
              Pay Once for 1 to 4 Years. Zero Auto-Renew Traps.
            </h2>
            <p className="text-sm text-[#71717A] mt-2">
              Choose the duration that fits your sales runway. All passes include full feature sovereignty.
            </p>
          </div>

          <PricingCardsGrid variant="home" />

          <p className="text-xs text-[#71717A] text-center">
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

          {/* Included in Every Plan Shared Strip directly below the cards */}
          <IncludedInEveryPlanStrip className="mt-6" />

          {/* Bottom helper & link */}
          <div className="pt-4 text-center space-y-3">
            <a
              href="/pricing"
              onClick={(e) => handleNav(e, '/pricing')}
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-bold text-white bg-[#6D28D9] hover:bg-[#5B21B6] rounded-xl transition-all shadow-md"
            >
              <span>Explore Full Pricing & Optional Seat Add-Ons</span>
              <ArrowRight className="w-4 h-4" />
            </a>
            <p className="text-xs text-[#71717A]">
              14-Day Self-Serve Instant Refund Guarantee on all multi-year passes. Need extra seats? Top up anytime.
            </p>
          </div>
        </div>
      </section>

      {/* FAQ Accordion */}
      <section className="py-20 bg-[#FFFFFF] border-t border-[#E4E4E7]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="text-xs font-bold uppercase tracking-wider text-[#6D28D9]">Clarity & Answers</span>
            <h2 className="text-3xl font-extrabold text-[#09090B] mt-1">Frequently Asked Questions</h2>
            <p className="text-sm text-[#71717A] mt-2">
              Everything you need to know about our licensing, storage custody, and refund policy.
            </p>
          </div>

          <div className="space-y-3">
            {FAQ_ITEMS.map((item) => {
              const isOpen = openFaq === item.id;
              return (
                <div
                  key={item.id}
                  className="border border-[#E4E4E7] rounded-xl overflow-hidden transition-all bg-[#FFFFFF]"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : item.id)}
                    className="w-full flex items-center justify-between p-4 sm:p-5 text-left font-bold text-sm sm:text-base text-[#09090B] hover:text-[#6D28D9] transition-colors"
                  >
                    <span>{item.question}</span>
                    <ChevronDown
                      className={`w-4 h-4 text-[#71717A] shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-[#6D28D9]' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-4 sm:px-5 pb-5 pt-1 text-xs sm:text-sm text-[#3F3F46] leading-relaxed border-t border-[#FAFAFA]">
                      {item.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Bottom Conversion Banner */}
      <section className="py-16 bg-[#180C2E] text-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-white/10 text-[#DDD6FE] border border-white/20">
            <ShieldCheck className="w-3.5 h-3.5 text-[#10B981]" />
            <span>14-Day Self-Serve Instant Refund Guarantee</span>
          </div>

          <h2 className="text-3xl sm:text-4xl font-extrabold text-white">
            Take Back Control of Your Sales Pipeline Today.
          </h2>

          <p className="text-sm sm:text-base text-white/70 max-w-2xl mx-auto">
            No monthly seat invoices. No vendor shutdown risk. Just honest, high-speed sales software you pay for once.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
            <a
              href={CRM_APP_URL}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-bold text-[#180C2E] bg-[#FFFFFF] hover:bg-[#F5F3FF] rounded-xl transition-all shadow-md"
            >
              <span>Get Started Upfront</span>
              <ArrowRight className="w-4 h-4" />
            </a>

            <a
              href={CRM_APP_DEMO_URL}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold text-white bg-white/10 hover:bg-white/20 border border-white/20 rounded-xl transition-all"
            >
              <span>Launch Live Demo Sandbox</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};
