import React, { useState } from 'react';
import {
  ArrowRight,
  Bot,
  Calendar,
  Check,
  ChevronRight,
  Database,
  FileText,
  Filter,
  Kanban,
  MessageSquare,
  Search,
  ShieldCheck,
  Sparkles,
  Users,
  WifiOff,
} from 'lucide-react';
import { SEOHead } from '../components/SEOHead';
import { FEATURE_PILLARS, ROADMAP_ITEMS } from '../config/features';

interface FeaturesPageProps {
  onNavigate: (path: string) => void;
}

export const FeaturesPage: React.FC<FeaturesPageProps> = ({ onNavigate }) => {
  const [activeFilter, setActiveFilter] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const handleNav = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    e.preventDefault();
    onNavigate(path);
  };

  const getPillarIcon = (name: string) => {
    switch (name) {
      case 'Kanban':
        return <Kanban className="w-5 h-5 text-[#6D28D9]" />;
      case 'Users':
        return <Users className="w-5 h-5 text-[#6D28D9]" />;
      case 'FileText':
        return <FileText className="w-5 h-5 text-[#6D28D9]" />;
      case 'Sparkles':
        return <Sparkles className="w-5 h-5 text-[#6D28D9]" />;
      case 'MessageSquare':
        return <MessageSquare className="w-5 h-5 text-[#6D28D9]" />;
      case 'ShieldCheck':
        return <ShieldCheck className="w-5 h-5 text-[#6D28D9]" />;
      default:
        return <Database className="w-5 h-5 text-[#6D28D9]" />;
    }
  };

  const filteredPillars = FEATURE_PILLARS.map((pillar) => {
    const matchesCategory = activeFilter === 'all' || pillar.title.toLowerCase().includes(activeFilter.toLowerCase());
    const matchedFeatures = pillar.features.filter(
      (f) =>
        f.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        f.description.toLowerCase().includes(searchQuery.toLowerCase())
    );
    return {
      ...pillar,
      visible: matchesCategory && (searchQuery ? matchedFeatures.length > 0 : true),
      features: searchQuery ? matchedFeatures : pillar.features,
    };
  }).filter((p) => p.visible);

  return (
    <div className="w-full">
      <SEOHead
        title="Features & Capabilities — All 34 Pillars & Roadmap | Kestrel CRM"
        description="Explore all 34 capabilities of Kestrel CRM across Pipeline Operations, Contact Intelligence, Quotes, BYOK AI, Zero-Fee Outreach, and BYOS Sovereignty."
        canonicalPath="/features"
      />

      {/* Header Banner */}
      <section className="pt-12 pb-16 bg-[#FAFAFA] border-b border-[#E4E4E7]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-[#F5F3FF] text-[#6D28D9] border border-[#DDD6FE]">
            <span>Complete Capability Catalog</span>
          </div>

          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-[#09090B]">
            All 34 CRM Capabilities. <br className="hidden sm:inline" />
            <span className="text-[#6D28D9]">Zero Gated Add-On Paywalls.</span>
          </h1>

          <p className="text-sm sm:text-base text-[#3F3F46] max-w-2xl mx-auto leading-relaxed">
            Every pass tier grants full access to all 34 core features. No artificial "Enterprise only" locks on custom fields, export tools, or pipeline stages.
          </p>

          {/* Quick Search & Filter Controls */}
          <div className="max-w-xl mx-auto pt-6 flex flex-col sm:flex-row items-center gap-3">
            <div className="relative w-full">
              <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-[#71717A]" />
              <input
                type="text"
                placeholder="Search across all 34 capabilities..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-4 py-2 text-xs bg-[#FFFFFF] border border-[#E4E4E7] rounded-xl text-[#09090B] kestrel-input"
              />
            </div>
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="text-xs text-[#6D28D9] font-medium shrink-0"
              >
                Clear
              </button>
            )}
          </div>
        </div>
      </section>

      {/* 6 Structured Pillars */}
      <section className="py-16 bg-[#FFFFFF]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          {filteredPillars.map((pillar) => (
            <div key={pillar.number} className="space-y-6">
              {/* Pillar Title Banner */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-[#E4E4E7]">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[#F5F3FF] border border-[#DDD6FE] flex items-center justify-center">
                    {getPillarIcon(pillar.iconName)}
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-mono font-bold text-[#6D28D9]">{pillar.number}</span>
                      <h2 className="text-xl font-bold text-[#09090B]">{pillar.title}</h2>
                    </div>
                    <p className="text-xs text-[#71717A] mt-0.5">{pillar.subtitle}</p>
                  </div>
                </div>

                <span className="text-xs font-mono text-[#71717A]">
                  {pillar.features.length} {pillar.features.length === 1 ? 'Feature' : 'Features'}
                </span>
              </div>

              {/* Grid of features in this pillar */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {pillar.features.map((feature) => (
                  <div
                    key={feature.id}
                    className="p-5 rounded-xl border border-[#E4E4E7] bg-[#FAFAFA] hover:bg-[#FFFFFF] hover:border-[#6D28D9] transition-all flex flex-col justify-between"
                  >
                    <div className="space-y-2">
                      <div className="flex items-center justify-between gap-2">
                        <h3 className="text-sm font-bold text-[#09090B]">{feature.name}</h3>
                        <Check className="w-3.5 h-3.5 text-[#10B981] shrink-0" />
                      </div>
                      <p className="text-xs text-[#3F3F46] leading-relaxed">{feature.description}</p>
                    </div>

                    <div className="pt-4 mt-3 border-t border-[#E4E4E7]/60 flex items-center justify-between text-[11px] font-mono text-[#71717A]">
                      <span>Included in All Passes</span>
                      <span className="text-[#10B981]">Active</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}

          {filteredPillars.length === 0 && (
            <div className="text-center py-12 text-[#71717A] text-sm">
              No features match "{searchQuery}". Try searching for "Kanban", "AI", "WhatsApp", or "Google Drive".
            </div>
          )}
        </div>
      </section>

      {/* Included Updates Roadmap Section */}
      <section className="py-20 bg-[#FAFAFA] border-t border-[#E4E4E7]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="text-xs font-bold uppercase tracking-wider text-[#6D28D9]">Future Value Guarantee</span>
            <h2 className="text-3xl font-extrabold text-[#09090B] mt-1">
              Included Updates Roadmap
            </h2>
            <p className="text-sm text-[#71717A] mt-2">
              Every multi-year pass includes all future software updates at zero extra charge. No "version upgrade" fees.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {ROADMAP_ITEMS.map((item) => (
              <div
                key={item.id}
                className={`p-6 rounded-2xl border flex flex-col justify-between transition-all ${
                  item.highlight
                    ? 'bg-[#FFFFFF] border-[#6D28D9] shadow-md ring-1 ring-[#6D28D9]'
                    : 'bg-[#FFFFFF] border-[#E4E4E7]'
                }`}
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-mono text-[11px] font-bold text-[#6D28D9]">{item.quarter}</span>
                    <span
                      className={`px-2 py-0.5 rounded text-[10px] font-semibold ${
                        item.status === 'In Active Development'
                          ? 'bg-[#ECFDF5] text-[#10B981] border border-[#A7F3D0]'
                          : 'bg-[#F4F4F5] text-[#71717A]'
                      }`}
                    >
                      {item.status}
                    </span>
                  </div>

                  <h3 className="text-base font-bold text-[#09090B]">{item.title}</h3>
                  <p className="text-xs text-[#3F3F46] leading-relaxed">{item.description}</p>
                </div>

                <div className="pt-4 mt-4 border-t border-[#E4E4E7] text-[11px] text-[#71717A]">
                  Automatic OTA deployment for pass holders
                </div>
              </div>
            ))}
          </div>

          {/* Two-Way Calendar Sync Highlight Callout */}
          <div className="mt-10 p-6 bg-[#FFFFFF] border border-[#DDD6FE] rounded-2xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-xl bg-[#F5F3FF] text-[#6D28D9] flex items-center justify-center shrink-0">
                <Calendar className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-sm font-bold text-[#09090B]">
                  Two-Way Google & Outlook Calendar Sync (Q1 Milestone)
                </h4>
                <p className="text-xs text-[#3F3F46] mt-0.5 max-w-xl">
                  Automatically sync sales meetings and demo invites into contact histories without requiring complex third-party connectors.
                </p>
              </div>
            </div>

            <a
              href="/pricing"
              onClick={(e) => handleNav(e, '/pricing')}
              className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-bold text-white bg-[#6D28D9] hover:bg-[#5B21B6] rounded-xl transition-all shrink-0"
            >
              <span>Lock In Your Pass</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </section>

      {/* CTA Footer Block */}
      <section className="py-16 bg-[#180C2E] text-white">
        <div className="max-w-4xl mx-auto px-4 text-center space-y-4">
          <h2 className="text-3xl font-bold">Ready to Experience True Software Sovereignty?</h2>
          <p className="text-sm text-white/70">
            Start with our 30-Day Pass ($9) or lock in multi-year savings with zero auto-renew traps.
          </p>
          <div className="pt-2">
            <a
              href="/pricing"
              onClick={(e) => handleNav(e, '/pricing')}
              className="inline-flex items-center gap-2 px-6 py-3 text-sm font-bold text-[#180C2E] bg-white hover:bg-[#F5F3FF] rounded-xl transition-all"
            >
              <span>Explore Pricing & Seat Packs</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};
