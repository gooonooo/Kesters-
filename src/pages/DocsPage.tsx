import React, { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Check,
  ChevronRight,
  Clock,
  Copy,
  ExternalLink,
  Search,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { SEOHead } from '../components/SEOHead';
import { SETUP_GUIDES, SetupGuide } from '../config/docsData';
import { CRM_APP_URL } from '../config/pricing';

export const DocsPage: React.FC = () => {
  const [selectedGuideId, setSelectedGuideId] = useState<string>(SETUP_GUIDES[0].id);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [copiedSnippet, setCopiedSnippet] = useState<string | null>(null);

  const activeGuide = SETUP_GUIDES.find((g) => g.id === selectedGuideId) || SETUP_GUIDES[0];
  const activeIndex = SETUP_GUIDES.findIndex((g) => g.id === activeGuide.id);
  const prevGuide = activeIndex > 0 ? SETUP_GUIDES[activeIndex - 1] : null;
  const nextGuide = activeIndex < SETUP_GUIDES.length - 1 ? SETUP_GUIDES[activeIndex + 1] : null;

  const filteredGuides = SETUP_GUIDES.filter(
    (g) =>
      g.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      g.subtitle.toLowerCase().includes(searchQuery.toLowerCase()) ||
      g.steps.some(
        (s) =>
          s.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          s.description.toLowerCase().includes(searchQuery.toLowerCase())
      )
  );

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedSnippet(text);
    setTimeout(() => setCopiedSnippet(null), 2000);
  };

  const handleSelectGuide = (id: string) => {
    setSelectedGuideId(id);
    // Smoothly scroll guide content into view if on mobile
    if (typeof window !== 'undefined' && window.innerWidth < 1024) {
      const articleEl = document.getElementById('guide-article');
      if (articleEl) {
        articleEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  };

  return (
    <div className="w-full">
      <SEOHead
        title="Setup Guides & Documentation Hub | Kestrel CRM"
        description="Comprehensive setup guides for Kestrel CRM: Quick Start in 5 Minutes, Free BYOK Gemini/OpenAI API Keys, BYOS Google Drive / OneDrive, and CSV Migration."
        canonicalPath="/docs"
      />

      {/* Header Banner */}
      <section className="pt-12 pb-12 bg-[#FAFAFA] border-b border-[#E4E4E7]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-[#F5F3FF] text-[#6D28D9] border border-[#DDD6FE]">
            <BookOpen className="w-3.5 h-3.5 text-[#6D28D9]" />
            <span>Searchable Documentation & Setup Hub</span>
          </div>

          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#09090B]">
            Kestrel CRM Setup Guides
          </h1>

          <p className="text-sm text-[#3F3F46] max-w-xl mx-auto">
            Step-by-step technical blueprints for connecting cloud storage, obtaining free Gemini API keys, and importing CSV data.
          </p>

          {/* Search Bar */}
          <div className="max-w-md mx-auto pt-2 relative">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-[#71717A]" />
            <input
              type="text"
              placeholder="Search guides, setup steps, or API keys..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-4 py-2 text-xs bg-[#FFFFFF] border border-[#E4E4E7] rounded-xl text-[#09090B] kestrel-input shadow-xs"
            />
          </div>
        </div>
      </section>

      {/* Main Documentation Container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* Mobile Horizontal Pill Selector (< 1024px) */}
        <div className="lg:hidden mb-6">
          <div className="text-[11px] font-bold uppercase tracking-wider text-[#71717A] mb-2 px-1 flex items-center justify-between">
            <span>Select Setup Guide</span>
            <span className="font-mono text-[#6D28D9]">{activeIndex + 1} of {SETUP_GUIDES.length}</span>
          </div>
          <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
            {SETUP_GUIDES.map((guide, idx) => {
              const isSelected = guide.id === activeGuide.id;
              return (
                <button
                  key={guide.id}
                  type="button"
                  onClick={() => handleSelectGuide(guide.id)}
                  className={`px-3.5 py-2 rounded-xl text-xs font-semibold whitespace-nowrap shrink-0 transition-all border flex items-center gap-2 ${
                    isSelected
                      ? 'bg-[#F5F3FF] border-[#6D28D9] text-[#6D28D9] shadow-xs'
                      : 'bg-[#FFFFFF] border-[#E4E4E7] text-[#3F3F46] hover:border-[#DDD6FE]'
                  }`}
                >
                  <span className={`w-4 h-4 rounded text-[10px] font-mono flex items-center justify-center font-bold ${
                    isSelected ? 'bg-[#6D28D9] text-white' : 'bg-[#FAFAFA] text-[#71717A]'
                  }`}>
                    {idx + 1}
                  </span>
                  <span>{guide.title.split(':')[0]}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Desktop Sticky Layout (Sidebar + Article) */}
        <div className="flex flex-col lg:flex-row items-start gap-8">
          {/* 1. Compact Sticky Left Sidebar (Desktop >= 1024px) */}
          <aside className="hidden lg:block lg:w-72 shrink-0 lg:sticky lg:top-24 lg:self-start space-y-4">
            <div className="flex items-center justify-between px-1">
              <h2 className="text-xs font-bold uppercase tracking-wider text-[#71717A]">
                Setup Guides ({filteredGuides.length})
              </h2>
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="text-[11px] text-[#6D28D9] hover:underline"
                >
                  Reset
                </button>
              )}
            </div>

            {/* Compact Guide List (No extra lines, fits comfortably) */}
            <nav className="space-y-1.5" aria-label="Documentation guides">
              {filteredGuides.map((guide, idx) => {
                const isSelected = guide.id === activeGuide.id;
                return (
                  <button
                    key={guide.id}
                    type="button"
                    onClick={() => handleSelectGuide(guide.id)}
                    className={`w-full text-left px-3.5 py-2.5 rounded-xl transition-all border flex items-center justify-between gap-2.5 group ${
                      isSelected
                        ? 'bg-[#F5F3FF] border-[#6D28D9] text-[#6D28D9] font-bold shadow-xs'
                        : 'bg-[#FFFFFF] border-[#E4E4E7] hover:border-[#DDD6FE] text-[#3F3F46] hover:text-[#09090B]'
                    }`}
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <span
                        className={`text-[10px] font-mono font-bold px-1.5 py-0.5 rounded shrink-0 ${
                          isSelected
                            ? 'bg-[#6D28D9] text-white'
                            : 'bg-[#FAFAFA] text-[#71717A] border border-[#E4E4E7] group-hover:text-[#6D28D9]'
                        }`}
                      >
                        {guide.badge}
                      </span>
                      <span className="text-xs truncate">{guide.title.replace(/^[^:]+:\s*/, '')}</span>
                    </div>

                    <ChevronRight
                      className={`w-3.5 h-3.5 shrink-0 transition-transform ${
                        isSelected ? 'text-[#6D28D9] translate-x-0.5' : 'text-[#A1A1AA] group-hover:text-[#3F3F46]'
                      }`}
                    />
                  </button>
                );
              })}
            </nav>

            {/* Quick Link Card at Bottom of Sticky Sidebar */}
            <div className="pt-2">
              <a
                href={CRM_APP_URL}
                className="w-full inline-flex items-center justify-between p-3 rounded-xl text-xs font-semibold text-[#6D28D9] bg-[#FFFFFF] hover:bg-[#F5F3FF] border border-[#DDD6FE] transition-colors shadow-2xs"
              >
                <span>Launch CRM Web App</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </aside>

          {/* 2. Scrollable Right Article Pane */}
          <main id="guide-article" className="flex-1 min-w-0 w-full">
            <article className="bg-[#FFFFFF] border border-[#E4E4E7] rounded-2xl p-6 sm:p-10 shadow-xs space-y-8">
              {/* Article Header */}
              <div className="space-y-3 pb-6 border-b border-[#E4E4E7]">
                <div className="flex items-center gap-2">
                  <span className="px-2.5 py-0.5 text-xs font-mono font-bold rounded-md bg-[#F5F3FF] text-[#6D28D9] border border-[#DDD6FE]">
                    {activeGuide.badge}
                  </span>
                  <span className="text-xs text-[#71717A] flex items-center gap-1 font-mono">
                    <Clock className="w-3.5 h-3.5 text-[#71717A]" />
                    {activeGuide.estimatedMinutes}
                  </span>
                </div>

                <h1 className="text-2xl sm:text-3xl font-extrabold text-[#09090B] tracking-tight">
                  {activeGuide.title}
                </h1>

                <p className="text-sm text-[#3F3F46] leading-relaxed">
                  {activeGuide.subtitle}
                </p>

                <div className="p-4 bg-[#FAFAFA] border border-[#E4E4E7] rounded-xl text-xs sm:text-sm text-[#3F3F46] leading-relaxed">
                  <strong className="text-[#09090B]">Overview: </strong>
                  {activeGuide.overview}
                </div>
              </div>

              {/* Numbered Steps */}
              <div className="space-y-8">
                {activeGuide.steps.map((step, idx) => (
                  <section key={idx} className="space-y-3">
                    <h2 className="text-base font-bold text-[#09090B] flex items-center gap-2.5">
                      <span className="w-6 h-6 rounded-md bg-[#F5F3FF] text-[#6D28D9] font-mono text-xs flex items-center justify-center font-bold shrink-0 border border-[#DDD6FE]">
                        {idx + 1}
                      </span>
                      <span>{step.title}</span>
                    </h2>

                    <p className="text-xs sm:text-sm text-[#3F3F46] leading-relaxed whitespace-pre-line pl-8.5">
                      {step.description}
                    </p>

                    {/* Code Snippet Box */}
                    {step.codeSnippet && (
                      <div className="ml-8.5 relative">
                        <div className="p-3 bg-[#180C2E] text-white rounded-xl font-mono text-xs overflow-x-auto flex items-center justify-between gap-4">
                          <code className="text-[#DDD6FE]">{step.codeSnippet}</code>
                          <button
                            type="button"
                            onClick={() => handleCopy(step.codeSnippet!)}
                            className="inline-flex items-center gap-1 text-[11px] text-white/80 hover:text-white px-2 py-1 rounded bg-white/10 hover:bg-white/20 transition-colors shrink-0"
                          >
                            {copiedSnippet === step.codeSnippet ? (
                              <Check className="w-3 h-3 text-[#10B981]" />
                            ) : (
                              <Copy className="w-3 h-3" />
                            )}
                            <span>{copiedSnippet === step.codeSnippet ? 'Copied' : 'Copy'}</span>
                          </button>
                        </div>
                      </div>
                    )}

                    {/* Pro & Security Tips */}
                    {step.tips && step.tips.length > 0 && (
                      <div className="ml-8.5 p-3.5 bg-[#ECFDF5] border border-[#A7F3D0] rounded-xl text-xs space-y-1.5">
                        <span className="font-bold text-[#10B981] flex items-center gap-1.5 text-[11px] uppercase tracking-wider">
                          <ShieldCheck className="w-3.5 h-3.5" />
                          Security & Configuration Tips:
                        </span>
                        <ul className="space-y-1 text-[#065F46] text-xs list-disc list-inside">
                          {step.tips.map((tip, tipIdx) => (
                            <li key={tipIdx}>{tip}</li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </section>
                ))}
              </div>

              {/* Previous Guide / Next Guide Navigation Footer */}
              <div className="pt-8 border-t border-[#E4E4E7] flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
                {prevGuide ? (
                  <button
                    type="button"
                    onClick={() => handleSelectGuide(prevGuide.id)}
                    className="inline-flex items-center gap-2 p-3 rounded-xl border border-[#E4E4E7] hover:border-[#DDD6FE] hover:bg-[#F5F3FF] text-left transition-all group flex-1"
                  >
                    <ArrowLeft className="w-4 h-4 text-[#71717A] group-hover:text-[#6D28D9] shrink-0" />
                    <div className="min-w-0">
                      <div className="text-[10px] text-[#71717A] uppercase tracking-wider font-semibold">Previous Guide</div>
                      <div className="text-xs font-bold text-[#09090B] group-hover:text-[#6D28D9] truncate">
                        {prevGuide.title.replace(/^[^:]+:\s*/, '')}
                      </div>
                    </div>
                  </button>
                ) : (
                  <div className="flex-1" />
                )}

                {nextGuide ? (
                  <button
                    type="button"
                    onClick={() => handleSelectGuide(nextGuide.id)}
                    className="inline-flex items-center justify-between gap-2 p-3 rounded-xl border border-[#E4E4E7] hover:border-[#DDD6FE] hover:bg-[#F5F3FF] text-right transition-all group flex-1"
                  >
                    <div className="min-w-0 text-right w-full">
                      <div className="text-[10px] text-[#71717A] uppercase tracking-wider font-semibold">Next Guide</div>
                      <div className="text-xs font-bold text-[#09090B] group-hover:text-[#6D28D9] truncate">
                        {nextGuide.title.replace(/^[^:]+:\s*/, '')}
                      </div>
                    </div>
                    <ArrowRight className="w-4 h-4 text-[#71717A] group-hover:text-[#6D28D9] shrink-0" />
                  </button>
                ) : (
                  <div className="flex-1" />
                )}
              </div>

              {/* Bottom Support Assistance Line */}
              <div className="pt-4 border-t border-[#FAFAFA] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-xs text-[#71717A]">
                <span>Have a question about storage permissions or SMTP?</span>
                <a
                  href="mailto:support@getkestrelcrm.com"
                  className="font-bold text-[#6D28D9] hover:underline"
                >
                  Email support@getkestrelcrm.com
                </a>
              </div>
            </article>
          </main>
        </div>
      </div>
    </div>
  );
};
