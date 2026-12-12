import React from 'react';
import { Check, Sparkles } from 'lucide-react';
import { PRICING_PLANS } from '../config/pricing';

interface PricingCardsGridProps {
  className?: string;
  variant?: 'home' | 'pricing';
}

export const PricingCardsGrid: React.FC<PricingCardsGridProps> = ({
  className = '',
  variant = 'pricing',
}) => {
  return (
    <div className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-5 ${className}`}>
      {PRICING_PLANS.map((plan) => {
        const isPopular = plan.popular;
        const bullets = variant === 'home' ? plan.homeFeatures : plan.features;
        return (
          <div
            key={plan.id}
            className={`rounded-2xl p-6 flex flex-col justify-between transition-all ${
              isPopular
                ? 'kestrel-card-popular ring-1 ring-[#6D28D9]'
                : 'kestrel-card hover:border-[#DDD6FE]'
            }`}
          >
            <div className="space-y-4">
              {/* Row 1: Tag/Badge - strictly h-7 (28px) */}
              <div className="h-7 flex items-center">
                {isPopular ? (
                  <span className="inline-flex items-center gap-1 text-[11px] font-bold text-white bg-[#6D28D9] px-2.5 py-0.5 rounded-full uppercase tracking-wider shadow-2xs">
                    <Sparkles className="w-3 h-3" />
                    <span>{plan.tag}</span>
                  </span>
                ) : (
                  <span className="text-[11px] font-bold text-[#71717A] uppercase tracking-wider">
                    {plan.tag}
                  </span>
                )}
              </div>

              {/* Row 2: Price at the top - spacious min-h-[104px] with NO line-clamp or overflow slicing */}
              <div className="py-3 border-y border-[#FAFAFA] min-h-[104px] flex flex-col justify-start">
                <div className="flex items-baseline gap-1.5">
                  <span className="text-4xl font-extrabold font-mono text-[#09090B] tabular-nums tracking-tight">
                    ${plan.price}
                  </span>
                  <span className="text-xs text-[#71717A] font-medium">/ {plan.duration}</span>
                </div>
                <p className="text-[11px] font-mono text-[#71717A] mt-1.5 leading-snug">
                  {plan.periodLabel}
                </p>
              </div>

              {/* Row 3: Title & Seats below the price - min-h-[58px] */}
              <div className="min-h-[58px] flex flex-col justify-start">
                <h3 className="text-lg xl:text-xl font-bold text-[#09090B] leading-tight tracking-tight">
                  {plan.name}
                </h3>
                <p className="text-xs font-semibold text-[#6D28D9] mt-1">{plan.seatsLabel}</p>
              </div>

              {/* Row 4: Description Box - min-h-[52px] with NO line-clamp so sentences are complete without ellipsis */}
              <div className="min-h-[52px] flex flex-col justify-start">
                <p className="text-xs text-[#3F3F46] leading-relaxed">{plan.description}</p>
              </div>

              {/* Row 5: Tiered Bullets - min-h-[38px] per item */}
              <ul className="space-y-2 pt-2 text-xs text-[#3F3F46]">
                {bullets.map((feat, i) => {
                  const isNonRefundable = feat.toLowerCase().includes('non-refundable');
                  return (
                    <li key={i} className="min-h-[38px] flex items-start gap-2">
                      {isNonRefundable ? (
                        <span className="w-3.5 h-3.5 rounded-full bg-zinc-200 text-zinc-600 text-[10px] flex items-center justify-center shrink-0 mt-0.5 font-bold">
                          –
                        </span>
                      ) : (
                        <Check className="w-3.5 h-3.5 text-[#10B981] shrink-0 mt-0.5" />
                      )}
                      <span className={`leading-snug ${isNonRefundable ? 'text-zinc-600' : 'text-[#27272A]'}`}>
                        {feat}
                      </span>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
        );
      })}
    </div>
  );
};
