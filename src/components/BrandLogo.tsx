import React from 'react';

interface BrandLogoProps {
  variant?: 'light' | 'dark';
  className?: string;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({ variant = 'light', className = '' }) => {
  const wordmarkColor = variant === 'dark' ? 'text-white' : 'text-slate-900';

  return (
    <span className={`group inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 ${className}`}>
      <img
        src="/android-chrome-192x192.png"
        alt="Veylo CRM"
        width={32}
        height={32}
        referrerPolicy="no-referrer"
        className="h-8 w-8 rounded-lg shadow-sm shrink-0 object-cover transition-transform duration-200 group-hover:-translate-y-0.5"
      />
      <span className={`font-bold text-xl tracking-tight leading-none ${wordmarkColor}`}>
        Veylo
      </span>
    </span>
  );
};
