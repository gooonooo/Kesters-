import React, { useState } from 'react';
import { SimpleModePreview } from './SimpleModePreview';
import { CompleteModePreview } from './CompleteModePreview';

export const CrmModeSwitcher: React.FC = () => {
  const [mode, setMode] = useState<'simple' | 'complete'>('complete');

  return (
    <div className="w-full">
      {/* Segmented Control Header */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-3 mb-4">
        <div>
          <span className="text-xs font-semibold uppercase tracking-wider text-[#6D28D9]">
            Interactive Live Simulation
          </span>
          <h3 className="text-lg font-bold text-[#09090B]">
            {mode === 'complete' ? 'Complete Mode: Full Sales Command Engine' : 'Simple Mode: Focused Speed for Solo Closers'}
          </h3>
        </div>

        {/* Mode Switcher Pill Toggle */}
        <div className="inline-flex p-1 bg-[#F4F4F5] rounded-lg border border-[#E4E4E7] shrink-0">
          <button
            type="button"
            onClick={() => setMode('simple')}
            className={`px-3.5 py-1.5 text-xs font-semibold rounded-md transition-all ${
              mode === 'simple'
                ? 'bg-[#6D28D9] text-white shadow-xs'
                : 'text-[#71717A] hover:text-[#09090B]'
            }`}
          >
            Simple Mode
          </button>
          <button
            type="button"
            onClick={() => setMode('complete')}
            className={`px-3.5 py-1.5 text-xs font-semibold rounded-md transition-all ${
              mode === 'complete'
                ? 'bg-[#6D28D9] text-white shadow-xs'
                : 'text-[#71717A] hover:text-[#09090B]'
            }`}
          >
            Complete Mode
          </button>
        </div>
      </div>

      {/* Render Selected View */}
      {mode === 'complete' ? <CompleteModePreview /> : <SimpleModePreview />}
    </div>
  );
};
