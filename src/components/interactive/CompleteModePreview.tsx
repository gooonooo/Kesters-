import React, { useState } from 'react';
import { ArrowRight, Bot, Database, DollarSign, FileText, Sparkles, Users } from 'lucide-react';

interface PipelineDeal {
  id: string;
  name: string;
  company: string;
  value: number;
  stage: 'Qualified' | 'Proposal' | 'Negotiation' | 'Closed Won';
  assignee: string;
}

const INITIAL_DEALS: PipelineDeal[] = [
  {
    id: 'd-1',
    name: 'Q1 Enterprise License',
    company: 'Apex Design Studio',
    value: 18500,
    stage: 'Proposal',
    assignee: 'Alex (You)',
  },
  {
    id: 'd-2',
    name: 'Fleet Logistics CRM Rollout',
    company: 'Vance Logistics Ltd',
    value: 34000,
    stage: 'Negotiation',
    assignee: 'Jordan (Seat 2)',
  },
  {
    id: 'd-3',
    name: 'Nordic Cloud Migration',
    company: 'Nordic Cloud Analytics',
    value: 22000,
    stage: 'Qualified',
    assignee: 'Sam (Seat 3)',
  },
  {
    id: 'd-4',
    name: 'Retail Deal Engine Pass',
    company: 'Horizon Bio Labs',
    value: 12500,
    stage: 'Closed Won',
    assignee: 'Alex (You)',
  },
];

export const CompleteModePreview: React.FC = () => {
  const [deals, setDeals] = useState<PipelineDeal[]>(INITIAL_DEALS);
  const [activeTab, setActiveTab] = useState<'pipeline' | 'quotes' | 'ai'>('pipeline');
  const [aiGenerating, setAiGenerating] = useState(false);
  const [aiSummary, setAiSummary] = useState<string | null>(null);

  const totalPipeline = deals.reduce((sum, d) => sum + d.value, 0);

  const advanceDeal = (id: string) => {
    setDeals((prev) =>
      prev.map((deal) => {
        if (deal.id !== id) return deal;
        if (deal.stage === 'Qualified') return { ...deal, stage: 'Proposal' };
        if (deal.stage === 'Proposal') return { ...deal, stage: 'Negotiation' };
        if (deal.stage === 'Negotiation') return { ...deal, stage: 'Closed Won' };
        return deal;
      })
    );
  };

  const runAiDraft = () => {
    setAiGenerating(true);
    setAiSummary(null);
    setTimeout(() => {
      setAiGenerating(false);
      setAiSummary(
        'Gemini Flash Deal Summary: Vance Logistics ($34,000) is awaiting clause 4 review. Probability of closing this week: 85%. Recommendation: trigger WhatsApp check-in with executive discount schedule.'
      );
    }, 400);
  };

  return (
    <div className="w-full bg-[#FAFAFA] border border-[#E4E4E7] rounded-xl overflow-hidden shadow-sm text-left">
      {/* Top Banner & Telemetry Header */}
      <div className="px-4 py-3 bg-[#FFFFFF] border-b border-[#E4E4E7] flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-[#6D28D9]" />
          <span className="text-xs font-bold uppercase tracking-wider text-[#180C2E]">Complete Mode</span>
          <span className="text-xs text-[#71717A] hidden sm:inline">· Full Pipeline & Enterprise Tools</span>
        </div>

        {/* Sovereignty Badges */}
        <div className="flex flex-wrap items-center gap-2">
          <div className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded text-[11px] font-mono bg-[#ECFDF5] text-[#10B981] border border-[#A7F3D0]">
            <Database className="w-3 h-3 text-[#10B981]" />
            <span>BYOS: Google Drive / AppFolder</span>
          </div>
          <div className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded text-[11px] font-mono bg-[#F5F3FF] text-[#6D28D9] border border-[#DDD6FE]">
            <Bot className="w-3 h-3 text-[#6D28D9]" />
            <span>BYOK: Gemini 2.0 Flash (Free Tier)</span>
          </div>
          <div className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded text-[11px] font-mono bg-[#FAFAFA] text-[#3F3F46] border border-[#E4E4E7]">
            <Users className="w-3 h-3 text-[#71717A]" />
            <span>10 Seats Active</span>
          </div>
        </div>
      </div>

      {/* Mode Sub-nav Tabs */}
      <div className="flex items-center gap-2 px-4 py-2 bg-[#FAFAFA] border-b border-[#E4E4E7] text-xs">
        <button
          type="button"
          onClick={() => setActiveTab('pipeline')}
          className={`px-3 py-1.5 rounded-lg font-medium transition-all ${
            activeTab === 'pipeline'
              ? 'bg-[#FFFFFF] text-[#6D28D9] shadow-xs border border-[#E4E4E7]'
              : 'text-[#71717A] hover:text-[#09090B]'
          }`}
        >
          Pipeline Kanban (${totalPipeline.toLocaleString()})
        </button>
        <button
          type="button"
          onClick={() => setActiveTab('quotes')}
          className={`px-3 py-1.5 rounded-lg font-medium transition-all ${
            activeTab === 'quotes'
              ? 'bg-[#FFFFFF] text-[#6D28D9] shadow-xs border border-[#E4E4E7]'
              : 'text-[#71717A] hover:text-[#09090B]'
          }`}
        >
          Quotes & Invoices (2 Active)
        </button>
        <button
          type="button"
          onClick={() => setActiveTab('ai')}
          className={`px-3 py-1.5 rounded-lg font-medium transition-all flex items-center gap-1 ${
            activeTab === 'ai'
              ? 'bg-[#FFFFFF] text-[#6D28D9] shadow-xs border border-[#E4E4E7]'
              : 'text-[#71717A] hover:text-[#09090B]'
          }`}
        >
          <Sparkles className="w-3.5 h-3.5 text-[#6D28D9]" />
          <span>BYOK AI Copilot</span>
        </button>
      </div>

      {/* Main Tab Content */}
      <div className="p-4 bg-[#FFFFFF] min-h-[340px]">
        {activeTab === 'pipeline' && (
          <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
            {(['Qualified', 'Proposal', 'Negotiation', 'Closed Won'] as const).map((stage) => {
              const stageDeals = deals.filter((d) => d.stage === stage);
              const stageTotal = stageDeals.reduce((acc, d) => acc + d.value, 0);
              return (
                <div key={stage} className="bg-[#FAFAFA] border border-[#E4E4E7] rounded-lg p-2.5 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between pb-2 border-b border-[#E4E4E7] mb-2">
                      <span className="text-xs font-bold text-[#09090B]">{stage}</span>
                      <span className="text-[11px] font-mono text-[#71717A]">${stageTotal.toLocaleString()}</span>
                    </div>

                    <div className="space-y-2">
                      {stageDeals.map((deal) => (
                        <div
                          key={deal.id}
                          className="bg-[#FFFFFF] border border-[#E4E4E7] rounded-md p-2 hover:border-[#6D28D9] transition-all shadow-xs"
                        >
                          <div className="text-xs font-semibold text-[#09090B]">{deal.name}</div>
                          <div className="text-[11px] text-[#71717A]">{deal.company}</div>
                          <div className="flex items-center justify-between mt-2 pt-1.5 border-t border-[#FAFAFA]">
                            <span className="text-xs font-mono font-bold text-[#6D28D9]">
                              ${deal.value.toLocaleString()}
                            </span>
                            {stage !== 'Closed Won' && (
                              <button
                                type="button"
                                onClick={() => advanceDeal(deal.id)}
                                title="Advance to next stage"
                                className="inline-flex items-center gap-1 text-[10px] text-[#6D28D9] hover:text-[#5B21B6] font-medium"
                              >
                                <span>Advance</span>
                                <ArrowRight className="w-2.5 h-2.5" />
                              </button>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="text-[10px] text-[#71717A] pt-2 mt-2 border-t border-[#E4E4E7] text-center">
                    {stageDeals.length} {stageDeals.length === 1 ? 'deal' : 'deals'}
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {activeTab === 'quotes' && (
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-[#09090B]">Multi-Currency Quotes & Invoices</span>
              <span className="text-xs text-[#71717A]">Auto-calculates taxes & discounts</span>
            </div>
            <div className="border border-[#E4E4E7] rounded-lg overflow-x-auto">
              <table className="w-full text-left text-xs min-w-[500px]">
                <thead className="bg-[#FAFAFA] text-[#71717A] font-semibold border-b border-[#E4E4E7]">
                  <tr>
                    <th className="p-2.5">Invoice #</th>
                    <th className="p-2.5">Client</th>
                    <th className="p-2.5">Status</th>
                    <th className="p-2.5">Amount</th>
                    <th className="p-2.5">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E4E4E7] text-[#09090B]">
                  <tr>
                    <td className="p-2.5 font-mono text-[#6D28D9]">INV-2026-081</td>
                    <td className="p-2.5 font-medium">Apex Design Studio</td>
                    <td className="p-2.5">
                      <span className="px-2 py-0.5 rounded text-[10px] font-semibold bg-[#ECFDF5] text-[#10B981] border border-[#A7F3D0]">
                        Paid (USD)
                      </span>
                    </td>
                    <td className="p-2.5 font-mono font-bold">$18,500.00</td>
                    <td className="p-2.5">
                      <button
                        type="button"
                        onClick={() => alert('Demo PDF generated locally without remote server call.')}
                        className="text-[#6D28D9] hover:underline font-medium"
                      >
                        Download PDF
                      </button>
                    </td>
                  </tr>
                  <tr>
                    <td className="p-2.5 font-mono text-[#6D28D9]">INV-2026-082</td>
                    <td className="p-2.5 font-medium">Nordic Cloud Analytics</td>
                    <td className="p-2.5">
                      <span className="px-2 py-0.5 rounded text-[10px] font-semibold bg-[#F5F3FF] text-[#6D28D9] border border-[#DDD6FE]">
                        Sent (EUR)
                      </span>
                    </td>
                    <td className="p-2.5 font-mono font-bold">€20,400.00</td>
                    <td className="p-2.5">
                      <button
                        type="button"
                        onClick={() => alert('Demo WhatsApp reminder link pre-filled.')}
                        className="text-[#10B981] hover:underline font-medium"
                      >
                        WhatsApp Link
                      </button>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === 'ai' && (
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <div>
                <h4 className="text-xs font-bold text-[#09090B]">Zero-Markup BYOK AI Copilot</h4>
                <p className="text-[11px] text-[#71717A]">
                  Connected to Google Gemini 2.0 Flash via client-side API.
                </p>
              </div>
              <button
                type="button"
                onClick={runAiDraft}
                disabled={aiGenerating}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-white bg-[#6D28D9] hover:bg-[#5B21B6] rounded-lg transition-colors"
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>{aiGenerating ? 'Analyzing Pipeline...' : 'Generate Pipeline Insight'}</span>
              </button>
            </div>

            <div className="p-3 bg-[#FAFAFA] border border-[#E4E4E7] rounded-lg min-h-[140px] flex items-center justify-center text-xs">
              {aiGenerating ? (
                <div className="flex items-center gap-2 text-[#6D28D9] animate-pulse">
                  <Sparkles className="w-4 h-4" />
                  <span>Analyzing deal stage velocity and closing probability...</span>
                </div>
              ) : aiSummary ? (
                <div className="text-[#180C2E] space-y-2 text-left w-full">
                  <div className="flex items-center gap-2 text-[#10B981] font-semibold text-xs">
                    <span className="w-2 h-2 rounded-full bg-[#10B981]" />
                    <span>Gemini Deal Analysis Generated</span>
                  </div>
                  <p className="text-xs text-[#3F3F46] leading-relaxed bg-[#FFFFFF] p-2.5 rounded border border-[#E4E4E7]">
                    {aiSummary}
                  </p>
                </div>
              ) : (
                <p className="text-[#71717A] text-center">
                  Click the button above to test zero-markup AI deal intelligence.
                </p>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Footer Strip */}
      <div className="px-4 py-2.5 bg-[#FAFAFA] border-t border-[#E4E4E7] flex flex-wrap items-center justify-between gap-2 text-[11px] text-[#71717A]">
        <span>Multi-Pipeline · Multi-Currency · Role Permissions · CSV Migrator</span>
        <span className="text-[#10B981] font-medium">100% Client-Side Encryption</span>
      </div>
    </div>
  );
};
