import React, { useEffect, useRef, useState } from 'react';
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
} from 'lucide-react';
import { SEOHead } from '../components/SEOHead';
import { Reveal } from '../components/Reveal';
import { SETUP_GUIDES } from '../config/docsData';
import { CRM_APP_URL } from '../config/pricing';

export const DocsPage: React.FC = () => {
  const [selectedGuideId, setSelectedGuideId] = useState<string>(SETUP_GUIDES[0].id);
  const [activeStepIndex, setActiveStepIndex] = useState<number>(0);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [copiedSnippet, setCopiedSnippet] = useState<string | null>(null);
  const stepRefs = useRef<Record<number, HTMLElement | null>>({});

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

  // 'Scroll Select' Active Step Tracking inside the open guide
  useEffect(() => {
    setActiveStepIndex(0);
    if (typeof window === 'undefined' || !('IntersectionObserver' in window)) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const idxStr = entry.target.getAttribute('data-step-index');
            if (idxStr !== null) {
              setActiveStepIndex(Number(idxStr));
            }
          }
        });
      },
      { rootMargin: '-22% 0px -58% 0px', threshold: 0.05 }
    );

    Object.values(stepRefs.current).forEach((el) => {
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [activeGuide.id]);

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedSnippet(text);
    setTimeout(() => setCopiedSnippet(null), 2000);
  };

  const handleSelectGuide = (id: string) => {
    setSelectedGuideId(id);
    setActiveStepIndex(0);
    if (typeof window !== 'undefined' && window.innerWidth < 1024) {
      const articleEl = document.getElementById('guide-article');
      if (articleEl) {
        articleEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  };

  const scrollToStep = (idx: number) => {
    setActiveStepIndex(idx);
    const el = stepRefs.current[idx];
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const filteredActiveIndex = Math.max(
    0,
    filteredGuides.findIndex((g) => g.id === activeGuide.id)
  );

  return (
    <div className="w-full">
      <SEOHead
        title="Setup Guides & Documentation Hub | Veylo CRM"
        description="Comprehensive setup guides for Veylo CRM: Quick Start in 5 Minutes, Free BYOK Gemini/OpenAI API Keys, BYOS Google Drive / OneDrive, and CSV Migration."
        canonicalPath="/docs"
      />

      {/* Header Banner */}
      <section className="pt-16 pb-16 veylo-hero-mesh border-b border-[#E4E4E7]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-5">
          <div className="veylo-aura-pill inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-mono font-semibold bg-[#FFFFFF] text-[#6D28D9] border border-[#DDD6FE]">
            <BookOpen className="w-4 h-4 text-[#2563EB]" />
            <span>Searchable Documentation & Setup Hub</span>
          </div>

          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-[#09090B]">
            Veylo CRM Setup Guides
          </h1>

          <p className="text-base sm:text-lg text-[#3F3F46] max-w-2xl mx-auto leading-relaxed">
            Clear blueprints for connecting private cloud storage, obtaining free Gemini API keys, and importing CSV data.
          </p>

          {/* Search Bar */}
          <div className="max-w-lg mx-auto pt-2 relative">
            <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-[#71717A]" />
            <input
              type="text"
              placeholder="Search guides, setup steps, or API keys..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-3 text-sm bg-[#FFFFFF] border border-[#E4E4E7] rounded-xl text-[#09090B] veylo-input shadow-xs"
            />
          </div>
        </div>
      </section>

      {/* Main Documentation Container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        {/* Mobile Horizontal Pill Selector (< 1024px) */}
        <div className="lg:hidden mb-6">
          <div className="text-xs font-bold uppercase tracking-wider text-[#71717A] mb-2.5 px-1 flex items-center justify-between">
            <span>Select Setup Guide</span>
            <span className="font-mono text-[#6D28D9]">
              {activeIndex + 1} of {SETUP_GUIDES.length}
            </span>
          </div>
          <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
            {SETUP_GUIDES.map((guide, idx) => {
              const isSelected = guide.id === activeGuide.id;
              return (
                <button
                  key={guide.id}
                  type="button"
                  onClick={() => handleSelectGuide(guide.id)}
                  className={`px-3.5 py-2.5 rounded-xl text-xs font-semibold whitespace-nowrap shrink-0 transition-all border flex items-center gap-2 ${
                    isSelected
                      ? 'bg-[#F5F3FF] border-[#6D28D9] text-[#6D28D9] shadow-xs'
                      : 'bg-[#FFFFFF] border-[#E4E4E7] text-[#3F3F46] hover:border-[#DDD6FE]'
                  }`}
                >
                  <span
                    className={`w-4 h-4 rounded text-[10px] font-mono flex items-center justify-center font-bold ${
                      isSelected ? 'bg-[#6D28D9] text-white' : 'bg-[#FAFAFA] text-[#71717A]'
                    }`}
                  >
                    {idx + 1}
                  </span>
                  <span>{guide.title.split(':')[0]}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Desktop Sticky Layout (Sidebar + Scroll-Select Step Tracker + Article) */}
        <div className="flex flex-col lg:flex-row items-start gap-10">
          {/* 1. Compact Sticky Left Sidebar */}
          <aside className="hidden lg:block lg:w-72 shrink-0 lg:sticky lg:top-24 lg:self-start space-y-6">
            <div className="space-y-3">
              <div className="flex items-center justify-between px-1">
                <h2 className="text-xs font-bold uppercase tracking-wider text-[#71717A]">
                  Setup Guides ({filteredGuides.length})
                </h2>
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    className="text-xs text-[#6D28D9] hover:underline"
                  >
                    Reset
                  </button>
                )}
              </div>

              <nav className="relative space-y-1.5" aria-label="Documentation guides">
                {filteredGuides.some((g) => g.id === activeGuide.id) && (
                  <span
                    aria-hidden="true"
                    style={{ transform: `translateY(${filteredActiveIndex * 50}px)` }}
                    className="veylo-spring-pill pointer-events-none absolute left-0 top-0 w-1 h-11 rounded-full bg-[#6D28D9] z-20"
                  />
                )}

                {filteredGuides.map((guide) => {
                  const isSelected = guide.id === activeGuide.id;
                  return (
                    <button
                      key={guide.id}
                      type="button"
                      onClick={() => handleSelectGuide(guide.id)}
                      className={`w-full h-11 text-left pl-4 pr-3.5 rounded-xl transition-all border flex items-center justify-between gap-2.5 group ${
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
            </div>

            {/* 'Scroll Select' Active Step Index inside Sidebar */}
            <div className="p-4 bg-[#FFFFFF] border border-[#E4E4E7] rounded-2xl space-y-3">
              <div className="text-[11px] font-bold uppercase tracking-wider text-[#71717A]">
                On This Guide
              </div>
              <div className="relative pl-3 border-l border-[#E4E4E7] space-y-1">
                <span
                  aria-hidden="true"
                  style={{ transform: `translateY(${activeStepIndex * 32}px)` }}
                  className="veylo-spring-pill pointer-events-none absolute -left-[2px] top-0.5 w-[3px] h-7 rounded-full bg-[#2563EB]"
                />
                {activeGuide.steps.map((step, sIdx) => {
                  const isStepActive = sIdx === activeStepIndex;
                  return (
                    <button
                      key={sIdx}
                      type="button"
                      onClick={() => scrollToStep(sIdx)}
                      className={`w-full h-7 text-left text-xs truncate px-2 rounded-md transition-colors ${
                        isStepActive
                          ? 'text-[#2563EB] font-bold bg-[#EFF6FF]/60'
                          : 'text-[#71717A] hover:text-[#09090B]'
                      }`}
                    >
                      {sIdx + 1}. {step.title.replace(/^Step \d+:\s*|^Option [A-Z]:\s*|^Method \d+:\s*/i, '')}
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <a
                href={CRM_APP_URL}
                className="veylo-aura-cta w-full inline-flex items-center justify-between p-3.5 rounded-xl text-xs font-bold text-white bg-[#0F172A] hover:bg-[#1E293B] shadow-xs"
              >
                <span>Get Veylo CRM</span>
                <ExternalLink className="w-3.5 h-3.5 text-[#93C5FD]" />
              </a>
            </div>
          </aside>

          {/* 2. Scrollable Right Article Pane */}
          <main id="guide-article" className="flex-1 min-w-0 w-full">
            <article className="bg-[#FFFFFF] border border-[#E4E4E7] rounded-2xl p-6 sm:p-10 shadow-xs space-y-8">
              {/* Article Header */}
              <Reveal>
                <div className="space-y-4 pb-6 border-b border-[#E4E4E7]">
                  <div className="flex items-center gap-3 text-xs font-mono">
                    <span className="font-bold text-[#6D28D9]">{activeGuide.badge}</span>
                    <span aria-hidden="true" className="text-[#CBD5E1]">·</span>
                    <span className="text-[#71717A] flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5 text-[#2563EB]" />
                      {activeGuide.estimatedMinutes}
                    </span>
                  </div>

                  <h2 className="text-2xl sm:text-4xl font-extrabold text-[#09090B] tracking-tight">
                    {activeGuide.title}
                  </h2>

                  <p className="text-base text-[#3F3F46] leading-relaxed">
                    {activeGuide.subtitle}
                  </p>

                  <div className="p-4 sm:p-5 bg-[#FAFAFA] border border-[#E4E4E7] rounded-xl text-sm text-[#3F3F46] leading-relaxed">
                    <strong className="text-[#09090B]">Overview: </strong>
                    {activeGuide.overview}
                  </div>
                </div>
              </Reveal>

              {/* Numbered Steps */}
              <div className="space-y-9">
                {activeGuide.steps.map((step, idx) => (
                  <section
                    key={idx}
                    data-step-index={idx}
                    ref={(el) => {
                      stepRefs.current[idx] = el;
                    }}
                    className="scroll-mt-24 space-y-3"
                  >
                    <Reveal delayMs={Math.min(idx * 40, 120)}>
                      <div className="space-y-3">
                        <h3 className="text-lg font-bold text-[#09090B] flex items-center gap-3">
                          <span
                            className={`w-7 h-7 rounded-lg font-mono text-xs flex items-center justify-center font-bold shrink-0 transition-colors ${
                              activeStepIndex === idx
                                ? 'bg-[#2563EB] text-white'
                                : 'bg-[#0F172A] text-white'
                            }`}
                          >
                            {idx + 1}
                          </span>
                          <span>{step.title}</span>
                        </h3>

                        <p className="text-sm sm:text-base text-[#3F3F46] leading-relaxed whitespace-pre-line pl-10">
                          {step.description}
                        </p>

                        {step.codeSnippet && (
                          <div className="ml-10 relative">
                            <div className="p-3.5 bg-[#0F172A] text-white rounded-xl font-mono text-xs sm:text-sm overflow-x-auto flex items-center justify-between gap-4 border border-slate-800">
                              <code className="text-[#93C5FD]">{step.codeSnippet}</code>
                              <button
                                type="button"
                                onClick={() => handleCopy(step.codeSnippet!)}
                                className="inline-flex items-center gap-1 text-xs text-slate-200 hover:text-white px-2.5 py-1 rounded-lg bg-white/10 hover:bg-white/20 transition-colors shrink-0"
                              >
                                {copiedSnippet === step.codeSnippet ? (
                                  <Check className="w-3.5 h-3.5 text-[#10B981]" />
                                ) : (
                                  <Copy className="w-3.5 h-3.5" />
                                )}
                                <span>{copiedSnippet === step.codeSnippet ? 'Copied' : 'Copy'}</span>
                              </button>
                            </div>
                          </div>
                        )}

                        {step.tips && step.tips.length > 0 && (
                          <div className="ml-10 p-4 bg-[#ECFDF5] border border-[#A7F3D0] rounded-xl text-xs sm:text-sm space-y-1.5">
                            <span className="font-bold text-[#10B981] flex items-center gap-1.5 text-xs uppercase tracking-wider">
                              <ShieldCheck className="w-4 h-4" />
                              Security & Configuration Tips:
                            </span>
                            <ul className="space-y-1 text-[#065F46] list-disc list-inside">
                              {step.tips.map((tip, tipIdx) => (
                                <li key={tipIdx}>{tip}</li>
                              ))}
                            </ul>
                          </div>
                        )}
                      </div>
                    </Reveal>
                  </section>
                ))}
              </div>

              {/* Previous / Next Navigation Footer */}
              <div className="pt-8 border-t border-[#E4E4E7] flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
                {prevGuide ? (
                  <button
                    type="button"
                    onClick={() => handleSelectGuide(prevGuide.id)}
                    className="inline-flex items-center gap-2.5 p-4 rounded-xl border border-[#E4E4E7] hover:border-[#DDD6FE] hover:bg-[#F5F3FF] text-left transition-all group flex-1"
                  >
                    <ArrowLeft className="w-4 h-4 text-[#71717A] group-hover:text-[#6D28D9] shrink-0" />
                    <div className="min-w-0">
                      <div className="text-[11px] text-[#71717A] uppercase tracking-wider font-semibold">Previous Guide</div>
                      <div className="text-sm font-bold text-[#09090B] group-hover:text-[#6D28D9] truncate">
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
                    className="inline-flex items-center justify-between gap-2.5 p-4 rounded-xl border border-[#E4E4E7] hover:border-[#DDD6FE] hover:bg-[#F5F3FF] text-right transition-all group flex-1"
                  >
                    <div className="min-w-0 text-right w-full">
                      <div className="text-[11px] text-[#71717A] uppercase tracking-wider font-semibold">Next Guide</div>
                      <div className="text-sm font-bold text-[#09090B] group-hover:text-[#6D28D9] truncate">
                        {nextGuide.title.replace(/^[^:]+:\s*/, '')}
                      </div>
                    </div>
                    <ArrowRight className="w-4 h-4 text-[#71717A] group-hover:text-[#6D28D9] shrink-0" />
                  </button>
                ) : (
                  <div className="flex-1" />
                )}
              </div>

              <div className="pt-4 border-t border-[#FAFAFA] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-xs sm:text-sm text-[#71717A]">
                <span>Have a question about storage permissions or SMTP?</span>
                <a
                  href="mailto:support@veylocrm.com"
                  className="font-bold text-[#6D28D9] hover:underline"
                >
                  Email support@veylocrm.com
                </a>
              </div>
            </article>
          </main>
        </div>
      </div>
    </div>
  );
};
