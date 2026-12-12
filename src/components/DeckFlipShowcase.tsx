import React, { useState } from 'react';
import {
  ArrowRight,
  Bot,
  Check,
  Database,
  FileText,
  Kanban,
  RotateCw,
} from 'lucide-react';
import { CRM_APP_DEMO_URL } from '../config/pricing';

interface DeckCardData {
  id: string;
  title: string;
  kicker: string;
  summary: string;
  highlightStat: string;
  accentBg: string;
  accentText: string;
  accentBorder: string;
  fanAngle: string;
  icon: React.ReactNode;
  backSpecs: string[];
}

const DECK_CARDS: DeckCardData[] = [
  {
    id: 'kanban-deals',
    title: 'Kanban Deals',
    kicker: 'Pipeline Operations',
    summary: 'Drag deals across Discovery, Qualified, Proposal, Negotiation, Closed Won, and Lost with instant totals.',
    highlightStat: '6 Live Stages',
    accentBg: 'bg-[#EFF6FF]',
    accentText: 'text-[#2563EB]',
    accentBorder: 'border-[#BFDBFE]',
    fanAngle: 'lg:-rotate-2 lg:hover:-rotate-0',
    icon: <Kanban className="w-5 h-5 text-[#2563EB]" />,
    backSpecs: [
      '1-click Simple & Complete Mode switch',
      'Probability-weighted stage forecasting',
      'Time-in-stage deal stagnation alerts',
    ],
  },
  {
    id: 'multi-currency-quotes',
    title: 'Multi-Currency Quotes',
    kicker: 'Quotes & Invoices',
    summary: 'Generate clean PDF estimates and convert signed proposals into trackable invoices in 20+ currencies.',
    highlightStat: '20+ Currencies',
    accentBg: 'bg-[#F5F3FF]',
    accentText: 'text-[#6D28D9]',
    accentBorder: 'border-[#DDD6FE]',
    fanAngle: 'lg:-rotate-1 lg:hover:rotate-0',
    icon: <FileText className="w-5 h-5 text-[#6D28D9]" />,
    backSpecs: [
      'USD, EUR, GBP, CAD, AUD, SGD & more',
      'Reusable SKU catalog with tax & discounts',
      '1-click Quote-to-Invoice conversion',
    ],
  },
  {
    id: 'ai-copilot',
    title: 'AI Copilot',
    kicker: 'Zero-Markup BYOK',
    summary: 'Connect your personal Gemini or OpenAI key for instant call summaries and deal follow-up drafts.',
    highlightStat: '$0 AI Markup',
    accentBg: 'bg-[#F5F3FF]',
    accentText: 'text-[#6D28D9]',
    accentBorder: 'border-[#DDD6FE]',
    fanAngle: 'lg:rotate-1 lg:hover:rotate-0',
    icon: <Bot className="w-5 h-5 text-[#6D28D9]" />,
    backSpecs: [
      'Runs direct from browser to model API',
      'Context-aware outreach & risk detection',
      'Zero prompt mining or monthly AI tiers',
    ],
  },
  {
    id: 'byos-drive-sync',
    title: 'BYOS Drive Sync',
    kicker: 'Private Custody',
    summary: 'Persist contacts, deals, and documents straight into your Google Drive, OneDrive, Dropbox, or disk.',
    highlightStat: '100% Ownership',
    accentBg: 'bg-[#ECFDF5]',
    accentText: 'text-[#10B981]',
    accentBorder: 'border-[#A7F3D0]',
    fanAngle: 'lg:rotate-2 lg:hover:rotate-0',
    icon: <Database className="w-5 h-5 text-[#10B981]" />,
    backSpecs: [
      'Minimal isolated Google drive.file scope',
      'Local SSD folder mode for air-gapped work',
      'Instant JSON & CSV one-click export',
    ],
  },
];

export const DeckFlipShowcase: React.FC = () => {
  const [flippedCards, setFlippedCards] = useState<Record<string, boolean>>({});
  const [deckSpread, setDeckSpread] = useState(false);

  const toggleCard = (id: string) => {
    setFlippedCards((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const anyFlipped = Object.values(flippedCards).some(Boolean);

  const toggleAll = () => {
    const nextState = !anyFlipped;
    const mapped: Record<string, boolean> = {};
    DECK_CARDS.forEach((c) => {
      mapped[c.id] = nextState;
    });
    setFlippedCards(mapped);
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="space-y-2 max-w-2xl">
          <span className="text-xs font-bold uppercase tracking-wider text-[#6D28D9]">
            Interactive Capability Deck
          </span>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-[#09090B] tracking-tight">
            Hover to Fan. Click Any Card to Flip Specs.
          </h2>
          <p className="text-sm sm:text-base text-[#3F3F46] leading-relaxed">
            Inspect the four core pillars included in every Veylo CRM pass—built for daily speed without lock-in.
          </p>
        </div>

        <button
          type="button"
          onClick={toggleAll}
          className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-bold text-[#0F172A] bg-[#FFFFFF] hover:bg-[#F5F3FF] border border-[#E4E4E7] hover:border-[#DDD6FE] rounded-xl transition-colors self-start md:self-auto whitespace-nowrap shrink-0 shadow-2xs"
        >
          <RotateCw className="w-3.5 h-3.5 text-[#6D28D9]" />
          <span>{anyFlipped ? 'Reset Deck Fronts' : 'Flip All 4 Cards'}</span>
        </button>
      </div>

      {/* Stacked Fanned 3D Perspective Grid */}
      <div
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-4 pt-2"
        onMouseEnter={() => setDeckSpread(true)}
        onMouseLeave={() => setDeckSpread(false)}
      >
        {DECK_CARDS.map((card, idx) => {
          const isFlipped = Boolean(flippedCards[card.id]);
          const fanShift =
            idx === 0
              ? deckSpread
                ? 'lg:-translate-y-2 lg:-rotate-1'
                : card.fanAngle
              : idx === 1
                ? deckSpread
                  ? 'lg:-translate-y-3 lg:rotate-0'
                  : card.fanAngle
                : idx === 2
                  ? deckSpread
                    ? 'lg:-translate-y-3 lg:rotate-0'
                    : card.fanAngle
                  : deckSpread
                    ? 'lg:-translate-y-2 lg:rotate-1'
                    : card.fanAngle;

          return (
            <div
              key={card.id}
              className={`veylo-deck-perspective h-[310px] transition-transform duration-300 ease-out ${fanShift}`}
            >
              <div
                role="button"
                tabIndex={0}
                aria-pressed={isFlipped}
                aria-label={`${card.title} preview card — click to flip`}
                onClick={() => toggleCard(card.id)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    toggleCard(card.id);
                  }
                }}
                className={`veylo-deck-card-inner cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#6D28D9] rounded-2xl ${
                  isFlipped ? 'is-flipped' : ''
                }`}
              >
                {/* Card Front */}
                <div className="veylo-deck-face absolute inset-0 bg-[#FFFFFF] border border-[#E4E4E7] hover:border-[#DDD6FE] rounded-2xl p-6 shadow-sm flex flex-col justify-between">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between gap-2">
                      <div
                        className={`w-10 h-10 rounded-xl ${card.accentBg} border ${card.accentBorder} flex items-center justify-center shrink-0`}
                      >
                        {card.icon}
                      </div>
                      <span className="text-[11px] font-mono font-bold text-[#71717A]">
                        0{idx + 1} · {card.highlightStat}
                      </span>
                    </div>

                    <div>
                      <span className={`text-[11px] font-bold uppercase tracking-wider ${card.accentText}`}>
                        {card.kicker}
                      </span>
                      <h3 className="text-lg font-extrabold text-[#09090B] mt-1">{card.title}</h3>
                      <p className="text-xs sm:text-sm text-[#3F3F46] leading-relaxed mt-2">
                        {card.summary}
                      </p>
                    </div>
                  </div>

                  <div className="pt-3 border-t border-[#E4E4E7] flex items-center justify-between text-xs font-semibold text-[#6D28D9]">
                    <span>Click to inspect specs</span>
                    <RotateCw className="w-3.5 h-3.5" />
                  </div>
                </div>

                {/* Card Back (App Navy #0F172A Surface) */}
                <div className="veylo-deck-face veylo-deck-back absolute inset-0 veylo-navy-surface text-white border border-white/15 rounded-2xl p-6 shadow-lg flex flex-col justify-between">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-mono font-bold text-[#93C5FD] uppercase tracking-wider">
                        {card.title} Specs
                      </span>
                      <span className="text-[11px] font-mono text-[#10B981]">Live Today</span>
                    </div>

                    <ul className="space-y-2.5 text-xs sm:text-sm text-slate-200">
                      {card.backSpecs.map((spec, sIdx) => (
                        <li key={sIdx} className="flex items-start gap-2">
                          <Check className="w-4 h-4 text-[#10B981] shrink-0 mt-0.5" />
                          <span className="leading-snug">{spec}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-3 border-t border-white/10 flex items-center justify-between gap-2">
                    <a
                      href={CRM_APP_DEMO_URL}
                      onClick={(e) => e.stopPropagation()}
                      className="inline-flex items-center gap-1 text-xs font-bold text-[#93C5FD] hover:text-white transition-colors"
                    >
                      <span>Start Free Demo</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </a>
                    <span className="text-[11px] font-mono text-slate-400 flex items-center gap-1">
                      <RotateCw className="w-3 h-3" />
                      Flip back
                    </span>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
