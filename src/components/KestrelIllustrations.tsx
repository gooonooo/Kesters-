import React from 'react';

export const ByosVaultIllustration: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg
    viewBox="0 0 280 120"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={`w-full h-auto ${className}`}
    aria-hidden="true"
  >
    <rect x="4" y="8" width="272" height="104" rx="14" fill="#F8FAFC" stroke="#E4E4E7" />
    {/* Kestrel Client Node */}
    <rect x="20" y="34" width="64" height="52" rx="10" fill="#0F172A" />
    <rect x="28" y="42" width="18" height="18" rx="5" fill="#6D28D9" />
    <path d="M34 47V55M34 51L39 47M34 51L39 55" stroke="#FFFFFF" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    <rect x="28" y="66" width="46" height="4" rx="2" fill="#334155" />
    <rect x="28" y="74" width="32" height="4" rx="2" fill="#2563EB" />

    {/* Encrypted Stream Lines */}
    <path d="M84 60H126" stroke="#10B981" strokeWidth="2" strokeDasharray="4 4" />
    <circle cx="105" cy="60" r="10" fill="#ECFDF5" stroke="#A7F3D0" />
    <path d="M102 60.5L104.2 62.5L108.5 57.5" stroke="#10B981" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M126 60L142 36M126 60H142M126 60L142 84" stroke="#CBD5E1" strokeWidth="1.5" />

    {/* Storage Destinations */}
    <rect x="142" y="22" width="118" height="22" rx="6" fill="#FFFFFF" stroke="#E2E8F0" />
    <circle cx="155" cy="33" r="4" fill="#2563EB" />
    <rect x="165" y="31" width="54" height="4" rx="2" fill="#0F172A" />
    <rect x="228" y="29" width="24" height="8" rx="4" fill="#ECFDF5" />

    <rect x="142" y="49" width="118" height="22" rx="6" fill="#FFFFFF" stroke="#E2E8F0" />
    <circle cx="155" cy="60" r="4" fill="#6D28D9" />
    <rect x="165" y="58" width="60" height="4" rx="2" fill="#0F172A" />
    <rect x="228" y="56" width="24" height="8" rx="4" fill="#ECFDF5" />

    <rect x="142" y="76" width="118" height="22" rx="6" fill="#FFFFFF" stroke="#E2E8F0" />
    <circle cx="155" cy="87" r="4" fill="#10B981" />
    <rect x="165" y="85" width="48" height="4" rx="2" fill="#0F172A" />
    <rect x="228" y="83" width="24" height="8" rx="4" fill="#ECFDF5" />
  </svg>
);

export const ByokBridgeIllustration: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg
    viewBox="0 0 280 120"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={`w-full h-auto ${className}`}
    aria-hidden="true"
  >
    <rect x="4" y="8" width="272" height="104" rx="14" fill="#F8FAFC" stroke="#E4E4E7" />
    {/* User Key */}
    <rect x="20" y="38" width="76" height="44" rx="10" fill="#F5F3FF" stroke="#DDD6FE" />
    <circle cx="38" cy="60" r="7" stroke="#6D28D9" strokeWidth="2" />
    <path d="M45 60H60M55 60V65M60 60V64" stroke="#6D28D9" strokeWidth="2" strokeLinecap="round" />
    <rect x="68" y="55" width="20" height="4" rx="2" fill="#6D28D9" opacity="0.4" />
    <rect x="68" y="62" width="14" height="4" rx="2" fill="#6D28D9" opacity="0.4" />

    {/* Direct Token Pipe */}
    <path d="M96 60H174" stroke="#6D28D9" strokeWidth="2" strokeDasharray="4 3" />
    <rect x="114" y="48" width="42" height="24" rx="12" fill="#0F172A" />
    <path d="M126 60H144M140 56L144 60L140 64" stroke="#10B981" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />

    {/* AI Model Endpoints */}
    <rect x="174" y="26" width="86" height="30" rx="8" fill="#FFFFFF" stroke="#DDD6FE" />
    <circle cx="190" cy="41" r="6" fill="#EFF6FF" />
    <path d="M190 37V45M186 41H194" stroke="#2563EB" strokeWidth="1.6" strokeLinecap="round" />
    <rect x="202" y="37" width="46" height="4" rx="2" fill="#0F172A" />
    <rect x="202" y="44" width="32" height="3" rx="1.5" fill="#10B981" />

    <rect x="174" y="64" width="86" height="30" rx="8" fill="#FFFFFF" stroke="#E2E8F0" />
    <circle cx="190" cy="79" r="6" fill="#ECFDF5" />
    <circle cx="190" cy="79" r="3" fill="#10B981" />
    <rect x="202" y="75" width="40" height="4" rx="2" fill="#0F172A" />
    <rect x="202" y="82" width="28" height="3" rx="1.5" fill="#64748B" />
  </svg>
);

export const PayOncePassIllustration: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg
    viewBox="0 0 280 120"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={`w-full h-auto ${className}`}
    aria-hidden="true"
  >
    <rect x="4" y="8" width="272" height="104" rx="14" fill="#0F172A" />
    <rect x="18" y="24" width="136" height="72" rx="10" fill="#1E293B" stroke="#334155" />
    <rect x="30" y="36" width="48" height="10" rx="5" fill="#6D28D9" />
    <rect x="30" y="54" width="84" height="6" rx="3" fill="#F8FAFC" />
    <rect x="30" y="66" width="64" height="5" rx="2.5" fill="#94A3B8" />
    <rect x="30" y="78" width="110" height="6" rx="3" fill="#10B981" />

    {/* Pass Shield */}
    <path
      d="M214 28L244 39V60C244 77 231 90 214 96C197 90 184 77 184 60V39L214 28Z"
      fill="#1E293B"
      stroke="#2563EB"
      strokeWidth="2"
    />
    <path
      d="M204 61L211 68L225 53"
      stroke="#10B981"
      strokeWidth="3"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);
