import React, { useState } from 'react';
import { ArrowRight, CheckCircle2, DollarSign, Filter, Plus, ShieldCheck, User } from 'lucide-react';

interface Deal {
  id: string;
  title: string;
  account: string;
  value: number;
  stage: 'Discovery' | 'Proposal' | 'Negotiation' | 'Won';
  owner: string;
  notes: string;
}

const SAMPLE_DEALS: Deal[] = [
  {
    id: 'kb-1',
    title: 'Cloud Infrastructure Retainer',
    account: 'Strata Systems GmbH',
    value: 28000,
    stage: 'Discovery',
    owner: 'Elena R.',
    notes: 'CTO expressed urgent need to replace legacy Salesforce by Q2.',
  },
  {
    id: 'kb-2',
    title: 'Agency Ops 30-Seat Rollout',
    account: 'Hyperion Creative Ltd',
    value: 14500,
    stage: 'Proposal',
    owner: 'Marcus V.',
    notes: 'Quote sent with 2-Year Small Team Pass + seat add-ons.',
  },
  {
    id: 'kb-3',
    title: 'Biotech Deal Pipeline Setup',
    account: 'Vanguard Genomics',
    value: 42000,
    stage: 'Negotiation',
    owner: 'Sarah J.',
    notes: 'Security team approved Google Drive AppFolder storage audit.',
  },
  {
    id: 'kb-4',
    title: 'Global Export CRM Migration',
    account: 'Solway Maritime Group',
    value: 36000,
    stage: 'Won',
    owner: 'Sarah J.',
    notes: 'Payment confirmed. All 5,000 CSV records migrated cleanly.',
  },
];

export const DealKanbanPreview: React.FC = () => {
  const [deals, setDeals] = useState<Deal[]>(SAMPLE_DEALS);
  const [selectedDeal, setSelectedDeal] = useState<Deal | null>(SAMPLE_DEALS[1]);
  const [filterOwner, setFilterOwner] = useState<string>('all');

  const filteredDeals = deals.filter((d) => (filterOwner === 'all' ? true : d.owner === filterOwner));

  const stages: Array<Deal['stage']> = ['Discovery', 'Proposal', 'Negotiation', 'Won'];

  const moveDeal = (id: string) => {
    setDeals((prev) =>
      prev.map((deal) => {
        if (deal.id !== id) return deal;
        const currIndex = stages.indexOf(deal.stage);
        if (currIndex < stages.length - 1) {
          const nextStage = stages[currIndex + 1];
          const updated = { ...deal, stage: nextStage };
          if (selectedDeal?.id === id) setSelectedDeal(updated);
          return updated;
        }
        return deal;
      })
    );
  };

  const addQuickDeal = () => {
    const newDeal: Deal = {
      id: `kb-${Date.now()}`,
      title: 'Enterprise Pilot Agreement',
      account: 'Lumina Health Partners',
      value: 19000,
      stage: 'Discovery',
      owner: 'Elena R.',
      notes: 'Initial discovery call requested 3-year upfront pricing terms.',
    };
    setDeals((prev) => [newDeal, ...prev]);
    setSelectedDeal(newDeal);
  };

  return (
    <div className="space-y-4">
      {/* Controls & Filter Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 p-3 bg-[#FFFFFF] border border-[#E4E4E7] rounded-xl text-xs">
        <div className="flex items-center gap-2">
          <Filter className="w-4 h-4 text-[#71717A]" />
          <span className="font-semibold text-[#09090B]">Filter Rep:</span>
          <select
            value={filterOwner}
            onChange={(e) => setFilterOwner(e.target.value)}
            className="bg-[#FAFAFA] border border-[#E4E4E7] rounded-md px-2 py-1 text-xs text-[#09090B] font-medium"
          >
            <option value="all">All Reps (Full Team)</option>
            <option value="Sarah J.">Sarah J.</option>
            <option value="Marcus V.">Marcus V.</option>
            <option value="Elena R.">Elena R.</option>
          </select>
        </div>

        <div className="flex items-center gap-3">
          <span className="font-mono text-xs font-bold text-[#6D28D9]">
            Total Value: ${deals.reduce((sum, d) => sum + d.value, 0).toLocaleString()}
          </span>
          <button
            type="button"
            onClick={addQuickDeal}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-white bg-[#6D28D9] hover:bg-[#5B21B6] rounded-lg transition-colors"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Create Test Deal</span>
          </button>
        </div>
      </div>

      {/* 4-Stage Kanban Columns */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {stages.map((stage) => {
          const colDeals = filteredDeals.filter((d) => d.stage === stage);
          const colTotal = colDeals.reduce((sum, d) => sum + d.value, 0);

          return (
            <div
              key={stage}
              className="bg-[#FAFAFA] border border-[#E4E4E7] rounded-xl p-3 flex flex-col justify-between min-h-[300px]"
            >
              <div>
                <div className="flex items-center justify-between pb-2 mb-2 border-b border-[#E4E4E7]">
                  <span className="text-xs font-bold text-[#09090B]">{stage}</span>
                  <span className="text-[11px] font-mono text-[#71717A]">${colTotal.toLocaleString()}</span>
                </div>

                <div className="space-y-2">
                  {colDeals.map((deal) => {
                    const isSelected = selectedDeal?.id === deal.id;
                    return (
                      <div
                        key={deal.id}
                        onClick={() => setSelectedDeal(deal)}
                        className={`p-2.5 rounded-lg border cursor-pointer transition-all ${
                          isSelected
                            ? 'bg-[#FFFFFF] border-[#6D28D9] shadow-sm ring-1 ring-[#6D28D9]'
                            : 'bg-[#FFFFFF] border-[#E4E4E7] hover:border-[#DDD6FE]'
                        }`}
                      >
                        <div className="text-xs font-semibold text-[#09090B] line-clamp-1">{deal.title}</div>
                        <div className="text-[11px] text-[#71717A] mb-2">{deal.account}</div>

                        <div className="flex items-center justify-between text-xs pt-1.5 border-t border-[#FAFAFA]">
                          <span className="font-mono font-bold text-[#6D28D9]">${deal.value.toLocaleString()}</span>
                          <span className="text-[10px] text-[#71717A] flex items-center gap-1">
                            <User className="w-2.5 h-2.5" />
                            {deal.owner}
                          </span>
                        </div>

                        {stage !== 'Won' && (
                          <div className="mt-2 pt-1 border-t border-[#FAFAFA] flex justify-end">
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                moveDeal(deal.id);
                              }}
                              className="inline-flex items-center gap-1 text-[10px] font-semibold text-[#6D28D9] hover:text-[#5B21B6]"
                            >
                              <span>Next Stage</span>
                              <ArrowRight className="w-2.5 h-2.5" />
                            </button>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="text-[10px] text-center text-[#71717A] pt-2 border-t border-[#E4E4E7]">
                {colDeals.length} {colDeals.length === 1 ? 'deal' : 'deals'}
              </div>
            </div>
          );
        })}
      </div>

      {/* Deal Inspection Card */}
      {selectedDeal && (
        <div className="p-4 bg-[#FFFFFF] border border-[#DDD6FE] rounded-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold text-[#09090B]">{selectedDeal.title}</span>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-[#F5F3FF] text-[#6D28D9] border border-[#DDD6FE]">
                {selectedDeal.stage}
              </span>
            </div>
            <p className="text-xs text-[#71717A]">
              Account: <span className="font-medium text-[#09090B]">{selectedDeal.account}</span> · Rep:{' '}
              <span className="font-medium text-[#09090B]">{selectedDeal.owner}</span>
            </p>
            <p className="text-xs text-[#3F3F46] italic">"{selectedDeal.notes}"</p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {selectedDeal.stage !== 'Won' && (
              <button
                type="button"
                onClick={() => moveDeal(selectedDeal.id)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-white bg-[#6D28D9] hover:bg-[#5B21B6] rounded-lg transition-colors"
              >
                <span>Advance to Next Stage</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            )}
            <span className="text-xs font-mono font-bold text-[#10B981] bg-[#ECFDF5] px-2.5 py-1.5 rounded-lg border border-[#A7F3D0]">
              ${selectedDeal.value.toLocaleString()} USD
            </span>
          </div>
        </div>
      )}
    </div>
  );
};
