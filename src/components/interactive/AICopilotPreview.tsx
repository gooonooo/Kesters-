import React, { useState } from 'react';
import { Bot, Check, Copy, Sparkles } from 'lucide-react';

interface PromptPreset {
  id: string;
  title: string;
  prompt: string;
  sampleOutput: string;
}

const PRESETS: PromptPreset[] = [
  {
    id: 'p-1',
    title: 'Draft Post-Demo Follow-Up',
    prompt: 'Write a warm, executive follow-up email to Elena at Nordic Cloud Analytics after today’s demo.',
    sampleOutput: `Subject: Nordic Cloud Analytics / Kestrel CRM Architecture & Next Steps

Hi Elena,

Thank you for your time today walking through your team's migration requirements from legacy systems.

Based on our discussion, here is what makes Kestrel CRM the natural fit for your 30-seat technical operations crew:
1. Complete Data Sovereignty (BYOS): Your entire database resides directly inside your team's Google Drive AppFolder or isolated S3/Local mount. Zero remote vendor database access.
2. Upfront Multi-Year Predictability: The 3-Year Growing Company Pass locks in your seat cost with zero annual price escalations or auto-renew surprises.
3. Bring Your Own Key AI: Your reps use your internal Google Gemini Flash key directly, keeping prompts private and eliminating per-seat AI markups.

I've attached our migration checklist. Would Thursday at 2 PM CET work for a brief 15-minute handoff with your sysadmin?

Best regards,
Alex | Kestrel CRM Lead`,
  },
  {
    id: 'p-2',
    title: 'Summarize Discovery Call Notes',
    prompt: 'Extract 3 critical action items and budget approval criteria from raw bulleted call notes.',
    sampleOutput: `🎯 Key Call Takeaways & Next Actions:
• Client Budget Status: Approved for multi-year software licensing upfront ($15k max cap). Highly interested in 4-Year Enterprise Pass.
• Core Security Requirement: Strict avoidance of third-party SaaS databases. BYOS to internal Microsoft OneDrive / SharePoint is mandatory.
• Next Immediate Steps:
  1. Alex: Email technical Google OAuth / OneDrive permissions spec sheet by end-of-day.
  2. Elena: Review CSV contact export headers to test universal field mapping.
  3. Team: Schedule final pilot sign-off for next Tuesday.`,
  },
  {
    id: 'p-3',
    title: 'Counter Auto-Renew SaaS Objections',
    prompt: 'How to explain to a CFO why paying for 2 years upfront saves 70% vs monthly Salesforce licenses.',
    sampleOutput: `💡 CFO Executive Financial Rationale:
"Unlike traditional per-seat CRMs that increase rates by 9–15% at every auto-renew anniversary, Kestrel CRM is purchased once for 2 full years upfront ($79 total for 10 seats).

That works out to approximately $0.33 per seat per month. Over 24 months, a comparable 10-user Salesforce or HubSpot deployment will cost $18,000–$36,000 in recurring seat charges, plus forced add-ons.

With Kestrel, you preserve $25,000+ in operational cash flow while retaining 100% of your data on your own cloud drives."`,
  },
];

export const AICopilotPreview: React.FC = () => {
  const [selectedPreset, setSelectedPreset] = useState<PromptPreset>(PRESETS[0]);
  const [copied, setCopied] = useState(false);
  const [isSimulating, setIsSimulating] = useState(false);

  const handleSelectPreset = (preset: PromptPreset) => {
    setIsSimulating(true);
    setSelectedPreset(preset);
    setTimeout(() => setIsSimulating(false), 300);
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(selectedPreset.sampleOutput);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="bg-[#FFFFFF] border border-[#E4E4E7] rounded-xl p-4 space-y-4 text-left">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-[#E4E4E7]">
        <div className="flex items-center gap-2">
          <div className="p-1.5 bg-[#F5F3FF] text-[#6D28D9] rounded-lg border border-[#DDD6FE]">
            <Bot className="w-4 h-4" />
          </div>
          <div>
            <h4 className="text-xs font-bold text-[#09090B]">BYOK AI Copilot Simulator</h4>
            <p className="text-[11px] text-[#71717A]">Powered by your direct Gemini or OpenAI key at zero markup</p>
          </div>
        </div>

        <div className="flex items-center gap-1.5 text-[11px] font-mono text-[#10B981] bg-[#ECFDF5] px-2.5 py-1 rounded-full border border-[#A7F3D0]">
          <span className="w-1.5 h-1.5 rounded-full bg-[#10B981]" />
          <span>Client-to-Provider Direct</span>
        </div>
      </div>

      {/* Preset Buttons */}
      <div>
        <span className="text-[11px] font-semibold text-[#71717A] uppercase tracking-wider block mb-2">
          Try a Sales Copilot Prompt:
        </span>
        <div className="flex flex-wrap gap-2">
          {PRESETS.map((p) => {
            const active = p.id === selectedPreset.id;
            return (
              <button
                key={p.id}
                type="button"
                onClick={() => handleSelectPreset(p)}
                className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-all ${
                  active
                    ? 'bg-[#6D28D9] text-white shadow-xs'
                    : 'bg-[#FAFAFA] text-[#3F3F46] hover:bg-[#F5F3FF] hover:text-[#6D28D9] border border-[#E4E4E7]'
                }`}
              >
                {p.title}
              </button>
            );
          })}
        </div>
      </div>

      {/* Prompt Input Box */}
      <div className="p-2.5 bg-[#FAFAFA] border border-[#E4E4E7] rounded-lg">
        <span className="text-[10px] text-[#71717A] uppercase font-semibold block mb-1">Simulated User Prompt:</span>
        <p className="text-xs text-[#09090B] font-medium italic">"{selectedPreset.prompt}"</p>
      </div>

      {/* Output Stream Box */}
      <div className="relative p-3.5 bg-[#180C2E] text-white rounded-lg min-h-[220px] font-mono text-xs leading-relaxed overflow-x-auto">
        <div className="flex items-center justify-between pb-2 mb-2 border-b border-white/10 text-[11px] text-[#DDD6FE]">
          <div className="flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 text-[#7C3AED]" />
            <span>Gemini 2.0 Flash Response:</span>
          </div>
          <button
            type="button"
            onClick={handleCopy}
            className="flex items-center gap-1 text-[10px] text-white/80 hover:text-white transition-colors"
          >
            {copied ? <Check className="w-3 h-3 text-[#10B981]" /> : <Copy className="w-3 h-3" />}
            <span>{copied ? 'Copied' : 'Copy'}</span>
          </button>
        </div>

        {isSimulating ? (
          <div className="flex items-center gap-2 text-white/70 py-6">
            <span className="w-2 h-2 rounded-full bg-[#7C3AED] animate-ping" />
            <span>Synthesizing deal parameters...</span>
          </div>
        ) : (
          <pre className="whitespace-pre-wrap font-sans text-xs text-slate-100">{selectedPreset.sampleOutput}</pre>
        )}
      </div>

      <div className="flex items-center justify-between text-[11px] text-[#71717A]">
        <span>Zero server proxy logging · Key stays in browser localStorage</span>
        <span className="text-[#6D28D9] font-semibold">Gemini Flash is free for typical volume</span>
      </div>
    </div>
  );
};
