import React from 'react';
import { Check, Sparkles, ShieldCheck } from 'lucide-react';
import { SHARED_CORE_FEATURES } from '../config/pricing';

interface IncludedInEveryPlanStripProps {
  className?: string;
}

export const IncludedInEveryPlanStrip: React.FC<IncludedInEveryPlanStripProps> = ({ className = '' }) => {
  return (
    <div className={`p-5 sm:p-6 bg-[#FAFAFA] border border-[#E4E4E7] rounded-2xl ${className}`}>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-[#E4E4E7]">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-[#F5F3FF] border border-[#DDD6FE] flex items-center justify-center text-[#6D28D9] shrink-0">
            <Sparkles className="w-4 h-4" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-[#09090B] tracking-tight">Included in Every Plan</h3>
            <p className="text-xs text-[#71717A]">
              Standard core sovereignty capabilities across all 5 passes with zero tier lockouts.
            </p>
          </div>
        </div>
        <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[11px] font-mono font-medium text-[#6D28D9] bg-[#F5F3FF] border border-[#DDD6FE] self-start sm:self-center shrink-0">
          <ShieldCheck className="w-3.5 h-3.5 text-[#10B981]" />
          <span>Full Feature Access Standard</span>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 pt-4">
        {SHARED_CORE_FEATURES.map((feature, idx) => (
          <div
            key={idx}
            className="flex items-center gap-2.5 bg-white px-3.5 py-2.5 rounded-xl border border-[#E4E4E7] text-xs font-semibold text-[#18181B] shadow-2xs hover:border-[#DDD6FE] transition-colors"
          >
            <Check className="w-4 h-4 text-[#10B981] shrink-0" />
            <span className="leading-snug">{feature}</span>
          </div>
        ))}
      </div>
    </div>
  );
};
