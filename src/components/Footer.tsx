import React from 'react';
import { Database, Lock, Mail, ShieldCheck } from 'lucide-react';
import { CRM_APP_DEMO_URL, CRM_APP_URL } from '../config/pricing';
import { BrandLogo } from './BrandLogo';

interface FooterProps {
  onNavigate: (path: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const handleNav = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    e.preventDefault();
    onNavigate(path);
  };

  return (
    <footer className="w-full bg-[#0F172A] text-white border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          {/* Brand & Mission Statement */}
          <div className="lg:col-span-2 space-y-4">
            <a
              href="/"
              onClick={(e) => handleNav(e, '/')}
              className="inline-flex items-center hover:opacity-95 transition-opacity"
              aria-label="Veylo CRM Home"
            >
              <BrandLogo variant="dark" />
            </a>
            <p className="text-sm text-slate-300 leading-relaxed max-w-sm">
              The CRM you pay for once—1 to 4 years upfront with zero auto-renew traps. Built around Bring Your Own
              Storage (BYOS) and Bring Your Own Key (BYOK) AI for permanent software ownership.
            </p>
            <div className="pt-2 flex flex-wrap gap-2 text-xs font-mono text-slate-200">
              <span className="inline-flex items-center gap-1.5 bg-white/5 border border-white/10 px-2.5 py-1 rounded-md">
                <ShieldCheck className="w-3.5 h-3.5 text-[#10B981]" />
                Zero Auto-Renew Traps
              </span>
              <span className="inline-flex items-center gap-1.5 bg-white/5 border border-white/10 px-2.5 py-1 rounded-md">
                <Database className="w-3.5 h-3.5 text-[#10B981]" />
                100% BYOS Custody
              </span>
            </div>
          </div>

          {/* Product Links */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#93C5FD]">Product</h4>
            <ul className="space-y-2.5 text-sm text-slate-300">
              <li>
                <a href="/features" onClick={(e) => handleNav(e, '/features')} className="hover:text-white transition-colors">
                  All 34 Pro Features
                </a>
              </li>
              <li>
                <a href="/pricing" onClick={(e) => handleNav(e, '/pricing')} className="hover:text-white transition-colors">
                  Pricing & Seat Packs
                </a>
              </li>
              <li>
                <a
                  href={CRM_APP_DEMO_URL}
                  className="hover:text-white transition-colors"
                >
                  Start Free Demo
                </a>
              </li>
              <li>
                <a
                  href={CRM_APP_URL}
                  className="hover:text-white transition-colors"
                >
                  Get Veylo CRM
                </a>
              </li>
            </ul>
          </div>

          {/* Company & Documentation */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#93C5FD]">Company & Guides</h4>
            <ul className="space-y-2.5 text-sm text-slate-300">
              <li>
                <a href="/about" onClick={(e) => handleNav(e, '/about')} className="hover:text-white transition-colors">
                  About & Founder Story
                </a>
              </li>
              <li>
                <a href="/docs" onClick={(e) => handleNav(e, '/docs')} className="hover:text-white transition-colors">
                  Setup Guides Hub
                </a>
              </li>
              <li>
                <a href="/docs" onClick={(e) => handleNav(e, '/docs')} className="hover:text-white transition-colors">
                  BYOK AI Configuration
                </a>
              </li>
              <li>
                <a href="/docs" onClick={(e) => handleNav(e, '/docs')} className="hover:text-white transition-colors">
                  Google Drive / BYOS Guide
                </a>
              </li>
            </ul>
          </div>

          {/* Support & Legal */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#93C5FD]">Support & Legal</h4>
            <ul className="space-y-2.5 text-sm text-slate-300">
              <li>
                <a href="/contact" onClick={(e) => handleNav(e, '/contact')} className="hover:text-white transition-colors">
                  Contact & Support
                </a>
              </li>
              <li>
                <a
                  href="mailto:support@veylocrm.com"
                  className="inline-flex items-center gap-1.5 text-[#DDD6FE] hover:text-white transition-colors"
                >
                  <Mail className="w-3.5 h-3.5 text-[#10B981]" />
                  <span>support@veylocrm.com</span>
                </a>
              </li>
              <li>
                <a href="/privacy" onClick={(e) => handleNav(e, '/privacy')} className="hover:text-white transition-colors">
                  Privacy Policy (Google OAuth)
                </a>
              </li>
              <li>
                <a href="/terms" onClick={(e) => handleNav(e, '/terms')} className="hover:text-white transition-colors">
                  Terms of Service
                </a>
              </li>
              <li>
                <a
                  href="/refund-policy"
                  onClick={(e) => handleNav(e, '/refund-policy')}
                  className="hover:text-white transition-colors"
                >
                  14-Day Self-Serve Refund
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Hairline & Legal Bar */}
        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p>© {new Date().getFullYear()} Veylo CRM (veylocrm.com). Built by Alan Ricky Martin.</p>
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1 text-[#10B981]">
              <Lock className="w-3 h-3" />
              <span>Zero-Tracker Architecture</span>
            </span>
            <span>·</span>
            <a
              href={CRM_APP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#93C5FD] hover:underline"
            >
              Launch CRM Web App
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
