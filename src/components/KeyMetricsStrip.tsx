import React from 'react';
import { ScrollCounter } from './ScrollCounter';

interface KeyMetricsStripProps {
  className?: string;
}

export const KeyMetricsStrip: React.FC<KeyMetricsStripProps> = ({ className = '' }) => {
  const metrics = [
    {
      label: 'Auto-Renew Traps',
      detail: 'Non-recurring upfront passes',
      target: 0,
      startFrom: 100,
      suffix: '%',
      accent: 'text-[#10B981]',
    },
    {
      label: 'Your Cloud Storage',
      detail: 'Private BYOS database custody',
      target: 100,
      startFrom: 0,
      suffix: '%',
      accent: 'text-[#2563EB]',
    },
    {
      label: 'Pro Features',
      detail: 'Live today across every pass',
      target: 34,
      startFrom: 0,
      suffix: '',
      accent: 'text-[#6D28D9]',
    },
    {
      label: 'Instant Refund',
      detail: 'Self-serve on 1–4 year passes',
      target: 14,
      startFrom: 0,
      suffix: '-Day',
      accent: 'text-[#0F172A]',
    },
  ];

  return (
    <div className={`grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 ${className}`}>
      {metrics.map((m) => (
        <div
          key={m.label}
          className="veylo-card rounded-2xl p-5 sm:p-6 flex flex-col justify-between space-y-2"
        >
          <div className={`text-3xl sm:text-4xl font-extrabold font-mono tracking-tight ${m.accent}`}>
            <ScrollCounter target={m.target} startFrom={m.startFrom} suffix={m.suffix} />
          </div>
          <div>
            <div className="text-sm sm:text-base font-bold text-[#09090B]">{m.label}</div>
            <p className="text-xs text-[#71717A] mt-0.5">{m.detail}</p>
          </div>
        </div>
      ))}
    </div>
  );
};
