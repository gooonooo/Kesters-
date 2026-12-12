import React from 'react';
import { ArrowRight, Database, HeartHandshake, Play, Wrench } from 'lucide-react';
import { SEOHead } from '../components/SEOHead';
import { KeyMetricsStrip } from '../components/KeyMetricsStrip';
import { Reveal } from '../components/Reveal';
import { CRM_APP_DEMO_URL, CRM_APP_URL } from '../config/pricing';

interface AboutPageProps {
  onNavigate: (path: string) => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({ onNavigate }) => {
  const handleNav = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    e.preventDefault();
    onNavigate(path);
  };

  return (
    <div className="w-full">
      <SEOHead
        title="About & Founder Story — Alan Ricky Martin | Veylo CRM"
        description="Read the personal story behind Veylo CRM from robotics engineer Alan Ricky Martin—why we built a pay-once, zero auto-renew CRM with BYOS storage and BYOK AI."
        canonicalPath="/about"
      />

      {/* Header Banner */}
      <section className="pt-16 pb-20 veylo-hero-mesh border-b border-[#E4E4E7]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-5">
          <div className="veylo-aura-pill inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-mono font-semibold bg-[#FFFFFF] text-[#6D28D9] border border-[#DDD6FE]">
            <span>Beta · New Product</span>
            <span aria-hidden="true">·</span>
            <span className="text-[#2563EB]">Founder Story</span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-[#09090B] leading-[1.1]">
            Why a Robotics Engineer <br className="hidden sm:inline" />
            <span className="text-[#6D28D9]">Built a Pay-Once CRM</span>
          </h1>

          <p className="text-base sm:text-lg text-[#3F3F46] max-w-2xl mx-auto leading-relaxed">
            No venture capital hype, no fabricated reviews—just an honest look at why Veylo CRM exists and the builder behind it.
          </p>
        </div>
      </section>

      {/* Main Founder Letter (~250 words) */}
      <section className="py-20 lg:py-24 bg-[#FFFFFF]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <Reveal>
            <div className="veylo-card rounded-2xl p-8 sm:p-12 space-y-8">
              {/* Author Header */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-[#E4E4E7]">
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-2xl bg-[#0F172A] text-white flex items-center justify-center font-extrabold text-xl border border-[#2563EB]/40 shadow-sm shrink-0">
                    AR
                  </div>
                  <div>
                    <h2 className="text-xl sm:text-2xl font-bold text-[#09090B]">Alan Ricky Martin</h2>
                    <p className="text-sm text-[#6D28D9] font-semibold">
                      Founder & Builder · Robotics Engineer
                    </p>
                  </div>
                </div>
                <span className="text-xs font-mono text-[#10B981] bg-[#ECFDF5] px-3 py-1 rounded-md border border-[#A7F3D0] self-start sm:self-center">
                  34 Live Features · Zero Lock-In
                </span>
              </div>

              {/* First-person Story (~250 words) */}
              <div className="space-y-5 text-base sm:text-lg text-[#3F3F46] leading-relaxed">
                <p>
                  Hi, I’m Alan Ricky Martin. By trade, I’m a robotics engineer, and building software for small teams wasn’t originally part of my plan. A while back, I started learning CRM tools for a job and quickly grew frustrated. Every tool I tested put hard limits on everyday features—contacts, pipelines, emails, basic exports—or locked the genuinely useful capabilities behind steep monthly pricing tiers. It felt like you had to pay twice just to use the data you already owned, and I simply couldn’t find everything in one clean, dependable place.
                </p>

                <p className="font-semibold text-[#09090B]">
                  So I decided to build Veylo CRM myself.
                </p>

                <p>
                  Truthfully, I’ve always dreamed of being an entrepreneur, and I’ve failed many times before this. I built products nobody needed, overcomplicated simple workflows, and learned a lot of painful lessons the hard way. Each setback taught me to stop chasing trends and instead build something genuinely practical that solves a real problem I faced firsthand.
                </p>

                <p>
                  With Veylo, I focused on doing things differently: one interface with both a calm Simple Mode and a full Complete Mode, storage that stays inside your own cloud or local folder, zero-markup AI with your own API key, and transparent upfront passes with no auto-renew traps.
                </p>

                <p>
                  It’s still early—we’re a focused, independent product—but this time, I truly believe I got it right.
                </p>

                <p className="font-semibold text-[#09090B]">
                  Thank you from the bottom of my heart for spending time here and using Veylo CRM.
                </p>
              </div>

              {/* Action CTAs */}
              <div className="pt-6 border-t border-[#E4E4E7] flex flex-col sm:flex-row items-center gap-4">
                <a
                  href={CRM_APP_DEMO_URL}
                  className="veylo-aura-cta veylo-blue-glow w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-bold text-white bg-[#2563EB] hover:bg-[#1D4ED8] rounded-xl shadow-md"
                >
                  <Play className="w-4 h-4 fill-white" />
                  <span>Start Free Demo</span>
                </a>

                <a
                  href="/features"
                  onClick={(e) => handleNav(e, '/features')}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold text-[#09090B] bg-[#FAFAFA] hover:bg-[#F5F3FF] border border-[#E4E4E7] hover:border-[#DDD6FE] rounded-xl transition-all"
                >
                  <span>Explore All 34 Live Features</span>
                  <ArrowRight className="w-4 h-4 text-[#6D28D9]" />
                </a>
              </div>
            </div>
          </Reveal>

          {/* Animated Scroll Metric Strip */}
          <Reveal>
            <KeyMetricsStrip />
          </Reveal>
        </div>
      </section>

      {/* Core Engineering Values */}
      <section className="py-20 bg-[#FAFAFA] border-t border-[#E4E4E7]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <Reveal>
            <div className="text-center max-w-2xl mx-auto space-y-3">
              <span className="text-xs font-bold uppercase tracking-wider text-[#6D28D9]">
                Engineering Commitments
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-[#09090B]">
                Built for Clarity, Not Lock-In
              </h2>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Reveal delayMs={0}>
              <div className="veylo-card rounded-2xl p-8 h-full space-y-4">
                <div className="w-12 h-12 rounded-xl bg-[#EFF6FF] border border-[#BFDBFE] flex items-center justify-center text-[#2563EB]">
                  <Wrench className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-[#09090B]">Honest Transparency</h3>
                <p className="text-sm sm:text-base text-[#3F3F46] leading-relaxed">
                  Veylo CRM never displays fake customer testimonials or invented metrics—you can judge all 34 live features directly inside the interactive demo.
                </p>
              </div>
            </Reveal>

            <Reveal delayMs={80}>
              <div className="veylo-card rounded-2xl p-8 h-full space-y-4">
                <div className="w-12 h-12 rounded-xl bg-[#ECFDF5] border border-[#A7F3D0] flex items-center justify-center text-[#10B981]">
                  <Database className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-[#09090B]">Your Files, Never Ours</h3>
                <p className="text-sm sm:text-base text-[#3F3F46] leading-relaxed">
                  Every contact, deal, and invoice lives inside your Google Drive, OneDrive, Dropbox, or Local Folder. You can back up to JSON anytime with one click.
                </p>
              </div>
            </Reveal>

            <Reveal delayMs={160}>
              <div className="veylo-card rounded-2xl p-8 h-full space-y-4">
                <div className="w-12 h-12 rounded-xl bg-[#F5F3FF] border border-[#DDD6FE] flex items-center justify-center text-[#6D28D9]">
                  <HeartHandshake className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-[#09090B]">Direct Builder Support</h3>
                <p className="text-sm sm:text-base text-[#3F3F46] leading-relaxed">
                  Have feedback or a missing workflow? Write directly to{' '}
                  <a href="mailto:support@veylocrm.com" className="text-[#6D28D9] font-semibold hover:underline">
                    support@veylocrm.com
                  </a>{' '}
                  and talk straight to the person writing the code.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Bottom Navy CTA */}
      <section className="py-20 veylo-navy-surface text-white">
        <div className="max-w-4xl mx-auto px-4 text-center space-y-6">
          <Reveal>
            <div className="space-y-6">
              <h2 className="text-3xl sm:text-4xl font-extrabold">See Veylo CRM in Action</h2>
              <p className="text-base text-slate-300 max-w-xl mx-auto">
                Switch between Simple Mode and Complete Mode right now—no credit card or signup required.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
                <a
                  href={CRM_APP_DEMO_URL}
                  className="veylo-aura-cta w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-bold text-white bg-[#2563EB] hover:bg-[#1D4ED8] rounded-xl shadow-md"
                >
                  <Play className="w-4 h-4 fill-white" />
                  <span>Start Free Demo</span>
                </a>
                <a
                  href={CRM_APP_URL}
                  className="veylo-aura-cta w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-bold text-[#0F172A] bg-white hover:bg-[#F5F3FF] rounded-xl"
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
