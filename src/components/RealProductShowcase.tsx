import React from 'react';
import { ArrowRight, Layers, Sparkles } from 'lucide-react';
import { CRM_APP_DEMO_URL } from '../config/pricing';

const COMPLETE_SCREENSHOT = '/assets/aistudio/Screenshot_2026-12-12_152348_37040a99.png';
const SIMPLE_SCREENSHOT = '/assets/aistudio/Screenshot_2026-12-12_152827_c84cbf58.png';

interface RealProductShowcaseProps {
  title?: string;
  subtitle?: string;
}

export const RealProductShowcase: React.FC<RealProductShowcaseProps> = ({
  title = 'Two Workflows Inside One App',
  subtitle = 'Start in Simple Mode for effortless daily closing, or toggle Complete Mode anytime for full executive pipeline analytics.',
}) => {
  return (
    <div className="space-y-10">
      <div className="text-center max-w-3xl mx-auto space-y-3">
        <span className="text-xs font-bold uppercase tracking-wider text-[#2563EB]">
          Live Product Visuals
        </span>
        <h2 className="text-3xl sm:text-4xl font-extrabold text-[#09090B] tracking-tight">
          {title}
        </h2>
        <p className="text-base sm:text-lg text-[#3F3F46] leading-relaxed">{subtitle}</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Card 1: Simple Mode */}
        <div className="veylo-card rounded-2xl overflow-hidden flex flex-col justify-between group">
          <div className="p-6 sm:p-8 space-y-3 border-b border-[#E4E4E7] bg-[#FFFFFF]">
            <div className="flex items-center justify-between gap-3">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#2563EB]">
                <Sparkles className="w-4 h-4" />
                <span>Simple Mode</span>
              </span>
              <span className="text-xs font-mono text-[#71717A]">Daily Kanban Flow</span>
            </div>
            <h3 className="text-xl sm:text-2xl font-bold text-[#09090B]">
              Simple Mode: Fast Deals Kanban Board
            </h3>
            <p className="text-sm sm:text-base text-[#3F3F46] leading-relaxed">
              Move deals across Discovery, Qualified, Proposal, Negotiation, Closed Won, and Closed Lost without unnecessary clutter.
            </p>
          </div>

          <div className="relative bg-[#0F172A] p-3 sm:p-4 overflow-hidden">
            <div className="rounded-xl overflow-hidden border border-white/10">
              <img
                src={SIMPLE_SCREENSHOT}
                alt="Veylo CRM Simple Mode Deals Kanban Board"
                referrerPolicy="no-referrer"
                className="w-full h-auto block transition-transform duration-500 ease-out group-hover:scale-[1.04]"
              />
            </div>
          </div>
        </div>

        {/* Card 2: Complete Mode */}
        <div className="veylo-card rounded-2xl overflow-hidden flex flex-col justify-between group">
          <div className="p-6 sm:p-8 space-y-3 border-b border-[#E4E4E7] bg-[#FFFFFF]">
            <div className="flex items-center justify-between gap-3">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#6D28D9]">
                <Layers className="w-4 h-4" />
                <span>Complete Mode</span>
              </span>
              <span className="text-xs font-mono text-[#71717A]">Executive Overview</span>
            </div>
            <h3 className="text-xl sm:text-2xl font-bold text-[#09090B]">
              Complete Mode: Full Revenue Command
            </h3>
            <p className="text-sm sm:text-base text-[#3F3F46] leading-relaxed">
              Inspect weighted forecasts, Closed Won vs. Goal gauges, probability-weighted stage funnels, and prioritized next actions.
            </p>
          </div>

          <div className="relative bg-[#0F172A] p-3 sm:p-4 overflow-hidden">
            <div className="rounded-xl overflow-hidden border border-white/10">
              <img
                src={COMPLETE_SCREENSHOT}
                alt="Veylo CRM Complete Mode Executive Overview Dashboard"
                referrerPolicy="no-referrer"
                className="w-full h-auto block transition-transform duration-500 ease-out group-hover:scale-[1.04]"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Live Demo Action Bar */}
      <div className="text-center pt-2">
        <a
          href={CRM_APP_DEMO_URL}
          className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-bold text-white bg-[#2563EB] hover:bg-[#1D4ED8] rounded-xl transition-all shadow-md veylo-blue-glow veylo-aura-cta"
        >
          <span>Start Free Demo & Switch Modes Live</span>
          <ArrowRight className="w-4 h-4" />
        </a>
      </div>
    </div>
  );
};
