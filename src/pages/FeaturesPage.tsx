import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  Check,
  Database,
  FileText,
  Kanban,
  MessageSquare,
  Play,
  Search,
  ShieldCheck,
  Sparkles,
  Users,
} from 'lucide-react';
import { SEOHead } from '../components/SEOHead';
import { RealProductShowcase } from '../components/RealProductShowcase';
import { DeckFlipShowcase } from '../components/DeckFlipShowcase';
import { Reveal } from '../components/Reveal';
import { FEATURE_PILLARS } from '../config/features';
import { CRM_APP_DEMO_URL, CRM_APP_URL } from '../config/pricing';

interface FeaturesPageProps {
  onNavigate: (path: string) => void;
}

export const FeaturesPage: React.FC<FeaturesPageProps> = ({ onNavigate }) => {
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [activePillarNumber, setActivePillarNumber] = useState<string>(FEATURE_PILLARS[0].number);
  const pillarRefs = useRef<Record<string, HTMLDivElement | null>>({});

  const handleNav = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    e.preventDefault();
    onNavigate(path);
  };

  const getPillarIcon = (name: string) => {
    switch (name) {
      case 'Kanban':
        return <Kanban className="w-5 h-5 text-[#2563EB]" />;
      case 'Users':
        return <Users className="w-5 h-5 text-[#6D28D9]" />;
      case 'FileText':
        return <FileText className="w-5 h-5 text-[#2563EB]" />;
      case 'Sparkles':
        return <Sparkles className="w-5 h-5 text-[#6D28D9]" />;
      case 'MessageSquare':
        return <MessageSquare className="w-5 h-5 text-[#10B981]" />;
      case 'ShieldCheck':
        return <ShieldCheck className="w-5 h-5 text-[#10B981]" />;
      default:
        return <Database className="w-5 h-5 text-[#6D28D9]" />;
    }
  };

  const filteredPillars = FEATURE_PILLARS.map((pillar) => {
    const matchedFeatures = pillar.features.filter(
      (f) =>
        f.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        f.description.toLowerCase().includes(searchQuery.toLowerCase())
    );
    return {
      ...pillar,
      visible: searchQuery ? matchedFeatures.length > 0 : true,
      features: searchQuery ? matchedFeatures : pillar.features,
    };
  }).filter((p) => p.visible);

  // 'Scroll Select' Active Highlight: smoothly tracks which pillar section is in view
  useEffect(() => {
    if (typeof window === 'undefined' || !('IntersectionObserver' in window)) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const num = entry.target.getAttribute('data-pillar-number');
            if (num) setActivePillarNumber(num);
          }
        });
      },
      { rootMargin: '-28% 0px -55% 0px', threshold: 0.01 }
    );

    Object.values(pillarRefs.current).forEach((el) => {
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [searchQuery]);

  const scrollToPillar = (pillarNumber: string) => {
    setActivePillarNumber(pillarNumber);
    const el = pillarRefs.current[pillarNumber];
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const activeIndex = Math.max(
    0,
    FEATURE_PILLARS.findIndex((p) => p.number === activePillarNumber)
  );

  return (
    <div className="w-full">
      <SEOHead
        title="Features & Capabilities — All 34 Live CRM Pillars | Veylo CRM"
        description="Explore all 34 live, production-ready capabilities of Veylo CRM across Pipeline Operations, Contact Intelligence, Quotes, BYOK AI, Zero-Fee Outreach, and BYOS Sovereignty."
        canonicalPath="/features"
      />

      {/* Header Banner */}
      <section className="pt-16 pb-20 veylo-hero-mesh border-b border-[#E4E4E7]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-5">
          <div className="veylo-aura-pill inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-mono font-semibold bg-[#FFFFFF] text-[#6D28D9] border border-[#DDD6FE]">
            <span>All 34 Pro Features</span>
            <span aria-hidden="true">·</span>
            <span className="text-[#10B981]">Live & Production-Ready Today</span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-[#09090B] leading-[1.08]">
            All 34 CRM Capabilities. <br className="hidden sm:inline" />
            <span className="text-[#6D28D9]">Zero Gated Add-On Paywalls.</span>
          </h1>

          <p className="text-base sm:text-lg text-[#3F3F46] max-w-2xl mx-auto leading-relaxed">
            Every pass tier unlocks every live feature today. No artificial Enterprise paywalls on custom fields, exports, or outreach channels.
          </p>

          {/* Search Input */}
          <div className="max-w-xl mx-auto pt-4">
            <div className="relative w-full">
              <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-[#71717A]" />
              <input
                type="text"
                placeholder="Search across all 34 live capabilities (e.g. Kanban, Gmail, AI, BYOS)..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-16 py-3 text-sm bg-[#FFFFFF] border border-[#E4E4E7] rounded-xl text-[#09090B] veylo-input shadow-2xs"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-[#6D28D9] font-semibold"
                >
                  Clear
                </button>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Real App Simple Mode vs Complete Mode Visual Comparison + 3D Deck Flip */}
      <section className="py-20 bg-[#FFFFFF] border-b border-[#E4E4E7]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
          <Reveal>
            <RealProductShowcase
              title="Two Workflows Inside One App"
              subtitle="Start in Simple Mode for effortless daily closing, or toggle Complete Mode anytime for full executive pipeline analytics."
            />
          </Reveal>

          <Reveal>
            <div className="pt-8 border-t border-[#E4E4E7]">
              <DeckFlipShowcase />
            </div>
          </Reveal>
        </div>
      </section>

      {/* Sticky 'Scroll Select' Active Pillar Highlight Bar */}
      <div className="sticky top-16 z-30 bg-[#FFFFFF]/95 backdrop-blur-md border-b border-[#E4E4E7]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2.5">
          {/* Desktop Equal-Column Gliding Pill Track */}
          <div className="hidden lg:block relative p-1 bg-[#F4F4F5] border border-[#E4E4E7] rounded-xl">
            <span
              aria-hidden="true"
              style={{ transform: `translateX(${activeIndex * 100}%)` }}
              className="veylo-spring-pill absolute top-1 bottom-1 left-1 w-[calc((100%-8px)/6)] rounded-lg bg-[#6D28D9] shadow-xs"
            />
            <div className="relative z-10 grid grid-cols-6 gap-0">
              {FEATURE_PILLARS.map((p) => {
                const isActive = p.number === activePillarNumber;
                return (
                  <button
                    key={p.number}
                    type="button"
                    onClick={() => scrollToPillar(p.number)}
                    className={`px-3 py-2 text-xs font-bold rounded-lg transition-colors truncate ${
                      isActive ? 'text-white' : 'text-[#3F3F46] hover:text-[#09090B]'
                    }`}
                  >
                    {p.number}. {p.title.split(' ')[0]}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Mobile Horizontal Pillar Jump Bar */}
          <div className="flex lg:hidden items-center gap-1.5 overflow-x-auto pb-1">
            {FEATURE_PILLARS.map((p) => {
              const isActive = p.number === activePillarNumber;
              return (
                <button
                  key={p.number}
                  type="button"
                  onClick={() => scrollToPillar(p.number)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold whitespace-nowrap shrink-0 transition-colors ${
                    isActive
                      ? 'bg-[#6D28D9] text-white shadow-2xs'
                      : 'bg-[#FAFAFA] text-[#3F3F46] border border-[#E4E4E7]'
                  }`}
                >
                  {p.number}. {p.title.split(' ')[0]}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* 6 Structured Live Pillars (No Roadmap Section) */}
      <section className="py-24 bg-[#FAFAFA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
          {filteredPillars.map((pillar) => (
            <div
              key={pillar.number}
              data-pillar-number={pillar.number}
              ref={(el) => {
                pillarRefs.current[pillar.number] = el;
              }}
              className="scroll-mt-36 space-y-8"
            >
              <Reveal>
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-[#E4E4E7]">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-[#FFFFFF] border border-[#E4E4E7] flex items-center justify-center shadow-2xs shrink-0">
                      {getPillarIcon(pillar.iconName)}
                    </div>
                    <div>
                      <div className="flex items-center gap-2.5">
                        <span className="text-xs font-mono font-bold text-[#6D28D9]">{pillar.number}.</span>
                        <h2 className="text-2xl font-bold text-[#09090B]">{pillar.title}</h2>
                      </div>
                      <p className="text-sm text-[#71717A] mt-0.5">{pillar.subtitle}</p>
                    </div>
                  </div>

                  <span className="text-xs font-mono text-[#71717A]">
                    {pillar.features.length} {pillar.features.length === 1 ? 'Feature' : 'Features'}
                  </span>
                </div>
              </Reveal>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {pillar.features.map((feature, fIdx) => (
                  <Reveal key={feature.id} delayMs={Math.min(fIdx * 40, 160)}>
                    <div className="veylo-card p-6 rounded-2xl h-full flex flex-col justify-between">
                      <div className="space-y-2.5">
                        <div className="flex items-center justify-between gap-2">
                          <h3 className="text-base font-bold text-[#09090B]">{feature.name}</h3>
                          <Check className="w-4 h-4 text-[#10B981] shrink-0" />
                        </div>
                        <p className="text-sm text-[#3F3F46] leading-relaxed">{feature.description}</p>
                      </div>

                      <div className="pt-4 mt-4 border-t border-[#E4E4E7]/70 flex items-center justify-between text-xs font-mono text-[#71717A]">
                        <span>Included in All Passes</span>
                        <span className="text-[#10B981] font-semibold">Live</span>
                      </div>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          ))}

          {filteredPillars.length === 0 && (
            <div className="text-center py-14 text-[#71717A] text-base">
              No features match "{searchQuery}". Try searching for "Kanban", "AI", "Gmail", or "Google Drive".
            </div>
          )}
        </div>
      </section>

      {/* Navy CTA Footer Block */}
      <section className="py-20 veylo-navy-surface text-white">
        <div className="max-w-4xl mx-auto px-4 text-center space-y-5">
          <Reveal>
            <div className="space-y-5">
              <h2 className="text-3xl sm:text-4xl font-extrabold">Ready to Try Simple & Complete Modes?</h2>
              <p className="text-base text-slate-300">
                Test all 34 live capabilities in our interactive demo or pick an upfront pass with zero auto-renew traps.
              </p>
              <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
                <a
                  href={CRM_APP_DEMO_URL}
                  className="veylo-aura-cta w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-bold text-white bg-[#2563EB] hover:bg-[#1D4ED8] rounded-xl"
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
                <a
                  href="/pricing"
                  onClick={(e) => handleNav(e, '/pricing')}
                  className="inline-flex items-center gap-1.5 px-4 py-3 text-sm font-semibold text-[#93C5FD] hover:text-white transition-colors"
                >
                  <span>Compare Passes</span>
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
