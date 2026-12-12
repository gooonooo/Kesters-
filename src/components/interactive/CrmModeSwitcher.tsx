import React, { useState, useEffect } from 'react';
import { Expand, Layers, Sparkles, X, ArrowRight } from 'lucide-react';
import { CRM_APP_DEMO_URL } from '../../config/pricing';

const COMPLETE_SCREENSHOT = '/assets/aistudio/Screenshot_2026-12-12_152348_37040a99.png';
const SIMPLE_SCREENSHOT = '/assets/aistudio/Screenshot_2026-12-12_152827_c84cbf58.png';

export const CrmModeSwitcher: React.FC = () => {
  const [mode, setMode] = useState<'simple' | 'complete'>('complete');
  const [lightboxOpen, setLightboxOpen] = useState(false);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const isComplete = mode === 'complete';
  const activeImg = isComplete ? COMPLETE_SCREENSHOT : SIMPLE_SCREENSHOT;
  const activeAlt = isComplete
    ? 'Veylo CRM Complete Mode — Executive Overview dashboard with KPI cards, pipeline stage funnel, and next actions queue'
    : 'Veylo CRM Simple Mode — Deals Kanban board with Discovery, Qualified, Proposal, Negotiation, Closed Won, and Closed Lost stages';

  return (
    <div className="w-full">
      {/* Control Header above Browser Frame */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-4 px-1">
        <div className="text-left space-y-1">
          <div className="flex items-center gap-2 text-xs font-mono text-[#2563EB] font-semibold">
            <span>Real Application Interface</span>
            <span aria-hidden="true">·</span>
            <span className="text-[#10B981]">{isComplete ? 'Complete Mode' : 'Simple Mode'}</span>
          </div>
          <h3 className="text-lg sm:text-xl font-bold text-[#09090B]">
            {isComplete
              ? 'Complete Mode — Executive Overview, Stage Funnel & Queue'
              : 'Simple Mode — Focused Daily Deals Kanban Board'}
          </h3>
        </div>

        {/* 'Switch On' Interactive Mode Toggle with Sliding Spring Pill */}
        <div
          role="tablist"
          aria-label="CRM interface mode"
          className="relative grid grid-cols-2 p-1 bg-[#F4F4F5] rounded-xl border border-[#E4E4E7] shrink-0 self-start md:self-center w-[280px] sm:w-[300px]"
        >
          {/* Spring Sliding Indicator Pill */}
          <span
            aria-hidden="true"
            className={`veylo-spring-pill absolute top-1 bottom-1 left-1 w-[calc(50%-4px)] rounded-lg shadow-xs ${
              isComplete
                ? 'translate-x-full bg-[#0F172A]'
                : 'translate-x-0 bg-[#2563EB]'
            }`}
          />

          <button
            type="button"
            role="tab"
            aria-selected={!isComplete}
            onClick={() => setMode('simple')}
            className={`relative z-10 inline-flex items-center justify-center gap-1.5 px-3 py-2 text-xs sm:text-sm font-bold rounded-lg transition-colors whitespace-nowrap ${
              !isComplete ? 'text-white' : 'text-[#3F3F46] hover:text-[#09090B]'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Simple Mode</span>
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={isComplete}
            onClick={() => setMode('complete')}
            className={`relative z-10 inline-flex items-center justify-center gap-1.5 px-3 py-2 text-xs sm:text-sm font-bold rounded-lg transition-colors whitespace-nowrap ${
              isComplete ? 'text-white' : 'text-[#3F3F46] hover:text-[#09090B]'
            }`}
          >
            <Layers className="w-3.5 h-3.5" />
            <span>Complete Mode</span>
          </button>
        </div>
      </div>

      {/* Browser-Frame Mockup wrapping the Real App Screenshots with Cross-Fade */}
      <div className="rounded-2xl overflow-hidden border border-[#CBD5E1] bg-[#0F172A] shadow-2xl">
        {/* Browser Chrome Top Bar (App Navy #0F172A) */}
        <div className="px-4 py-2.5 bg-[#0F172A] border-b border-white/10 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-rose-500/80" />
            <span className="w-2.5 h-2.5 rounded-full bg-amber-400/80" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#10B981]/90" />
          </div>

          <div className="hidden sm:flex items-center gap-2 px-4 py-1 rounded-lg bg-[#1E293B] border border-white/10 text-[11px] font-mono text-slate-300 max-w-md w-full justify-center truncate">
            <span>https://app.veylocrm.com/{isComplete ? 'dashboard' : 'deals'}</span>
          </div>

          <button
            type="button"
            onClick={() => setLightboxOpen(true)}
            className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[11px] font-semibold text-slate-200 hover:text-white bg-white/10 hover:bg-white/20 transition-colors whitespace-nowrap shrink-0"
            title="Inspect full resolution screenshot"
          >
            <Expand className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Zoom View</span>
          </button>
        </div>

        {/* Stacked Cross-Fade Screenshot Viewport (No flicker or layout jump) */}
        <div
          className="relative group cursor-zoom-in bg-[#F8FAFC] overflow-hidden"
          onClick={() => setLightboxOpen(true)}
        >
          {/* Base spacer / Complete Mode Layer */}
          <img
            src={COMPLETE_SCREENSHOT}
            alt="Veylo CRM Complete Mode — Executive Overview dashboard with KPI cards, pipeline stage funnel, and next actions queue"
            referrerPolicy="no-referrer"
            className={`w-full h-auto block object-cover transition-all duration-300 ease-out group-hover:scale-[1.015] ${
              isComplete
                ? 'opacity-100 scale-100 relative z-10'
                : 'opacity-0 scale-[0.985] relative z-0 pointer-events-none'
            }`}
          />

          {/* Overlay Simple Mode Layer */}
          <img
            src={SIMPLE_SCREENSHOT}
            alt="Veylo CRM Simple Mode — Deals Kanban board with Discovery, Qualified, Proposal, Negotiation, Closed Won, and Closed Lost stages"
            referrerPolicy="no-referrer"
            className={`w-full h-full object-cover object-top absolute inset-0 transition-all duration-300 ease-out group-hover:scale-[1.015] ${
              !isComplete
                ? 'opacity-100 scale-100 z-10'
                : 'opacity-0 scale-[0.985] z-0 pointer-events-none'
            }`}
          />

          {/* Bottom-Right Subtle Inspect Cue on Hover */}
          <div className="pointer-events-none absolute bottom-4 right-4 z-20 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
            <span className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold text-white bg-[#0F172A]/90 backdrop-blur-sm border border-white/20 shadow-lg">
              <Expand className="w-3.5 h-3.5 text-[#2563EB]" />
              <span>Click to inspect {isComplete ? 'Complete Mode' : 'Simple Mode'}</span>
            </span>
          </div>
        </div>
      </div>

      {/* Bottom Interactive Caption Strip */}
      <div className="mt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2 px-1 text-xs sm:text-sm text-[#3F3F46]">
        <p>
          <strong className="text-[#09090B]">{isComplete ? 'Complete Mode:' : 'Simple Mode:'}</strong>{' '}
          {isComplete
            ? 'Full revenue operations with KPI totals ($63,700 open pipeline), weighted forecast, funnel bars, and priority action queue.'
            : 'Clutter-free daily flow featuring a drag-and-drop deals board across Discovery, Qualified, Proposal, Negotiation, Closed Won, and Lost.'}
        </p>
        <a
          href={CRM_APP_DEMO_URL}
          className="inline-flex items-center gap-1.5 font-bold text-[#2563EB] hover:text-[#1D4ED8] whitespace-nowrap shrink-0"
        >
          <span>Start Free Demo</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </a>
      </div>

      {/* Fullscreen Lightbox Modal for Crisp Inspection */}
      {lightboxOpen && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/90 backdrop-blur-sm flex flex-col items-center justify-center p-4 sm:p-8"
          onClick={() => setLightboxOpen(false)}
        >
          <div
            className="w-full max-w-6xl bg-[#0F172A] border border-white/15 rounded-2xl overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-4 py-3 border-b border-white/10 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <span className="text-sm font-bold text-white">
                  {isComplete ? 'Complete Mode — Executive Overview' : 'Simple Mode — Deals Kanban Board'}
                </span>
                <div className="inline-flex p-0.5 bg-white/10 rounded-lg">
                  <button
                    type="button"
                    onClick={() => setMode('simple')}
                    className={`px-3 py-1 text-xs font-semibold rounded-md transition-colors ${
                      !isComplete ? 'bg-[#2563EB] text-white' : 'text-slate-300 hover:text-white'
                    }`}
                  >
                    Simple Mode
                  </button>
                  <button
                    type="button"
                    onClick={() => setMode('complete')}
                    className={`px-3 py-1 text-xs font-semibold rounded-md transition-colors ${
                      isComplete ? 'bg-[#6D28D9] text-white' : 'text-slate-300 hover:text-white'
                    }`}
                  >
                    Complete Mode
                  </button>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <a
                  href={CRM_APP_DEMO_URL}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold text-white bg-[#2563EB] hover:bg-[#1D4ED8] rounded-lg transition-colors"
                >
                  <span>Start Free Demo</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>
                <button
                  type="button"
                  onClick={() => setLightboxOpen(false)}
                  className="p-1.5 rounded-lg text-slate-300 hover:text-white hover:bg-white/10 transition-colors"
                  aria-label="Close preview"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            <div className="max-h-[82vh] overflow-auto bg-[#F8FAFC]">
              <img
                src={activeImg}
                alt={activeAlt}
                referrerPolicy="no-referrer"
                className="w-full h-auto block"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
