import React from 'react';
import { Database, Lock, Mail, ShieldCheck } from 'lucide-react';
import { CRM_APP_DEMO_URL, CRM_APP_URL } from '../config/pricing';

interface FooterProps {
  onNavigate: (path: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const handleNav = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    e.preventDefault();
    onNavigate(path);
  };

  return (
    <footer className="w-full bg-[#180C2E] text-white border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          {/* Brand & Mission Statement */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-[#6D28D9] flex items-center justify-center text-white font-black text-base shadow-xs">
                K
              </div>
              <span className="font-extrabold text-xl tracking-tight text-white">
                Kestrel <span className="text-[#DDD6FE]">CRM</span>
              </span>
            </div>
            <p className="text-sm text-white/70 leading-relaxed max-w-sm">
              The CRM you pay for once—1 to 4 years upfront with zero auto-renew traps. Built around Bring Your Own
              Storage (BYOS) and Bring Your Own Key (BYOK) AI for permanent software sovereignty.
            </p>
            <div className="pt-2 flex flex-wrap gap-2 text-xs font-mono text-[#DDD6FE]">
              <span className="inline-flex items-center gap-1 bg-white/5 border border-white/10 px-2.5 py-1 rounded-md">
                <ShieldCheck className="w-3.5 h-3.5 text-[#10B981]" />
                Zero Auto-Renew Traps
              </span>
              <span className="inline-flex items-center gap-1 bg-white/5 border border-white/10 px-2.5 py-1 rounded-md">
                <Database className="w-3.5 h-3.5 text-[#10B981]" />
                100% BYOS Custody
              </span>
            </div>
          </div>

          {/* Product Links */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#DDD6FE]">Product</h4>
            <ul className="space-y-2 text-sm text-white/70">
              <li>
                <a href="/features" onClick={(e) => handleNav(e, '/features')} className="hover:text-white transition-colors">
                  All 34 Capabilities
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
                  Interactive Live Sandbox
                </a>
              </li>
            </ul>
          </div>

          {/* Setup & Guides */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#DDD6FE]">Documentation</h4>
            <ul className="space-y-2 text-sm text-white/70">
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
              <li>
                <a href="/docs" onClick={(e) => handleNav(e, '/docs')} className="hover:text-white transition-colors">
                  CSV Migration Engine
                </a>
              </li>
            </ul>
          </div>

          {/* Support & Legal */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#DDD6FE]">Support & Legal</h4>
            <ul className="space-y-2 text-sm text-white/70">
              <li>
                <a href="/contact" onClick={(e) => handleNav(e, '/contact')} className="hover:text-white transition-colors">
                  Contact & Support
                </a>
              </li>
              <li>
                <a
                  href="mailto:support@getkestrelcrm.com"
                  className="inline-flex items-center gap-1.5 text-[#DDD6FE] hover:text-white transition-colors"
                >
                  <Mail className="w-3.5 h-3.5 text-[#10B981]" />
                  <span>support@getkestrelcrm.com</span>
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
        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/50">
          <p>© {new Date().getFullYear()} Kestrel CRM (getkestrelcrm.com). All rights reserved.</p>
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1 text-[#10B981]">
              <Lock className="w-3 h-3" />
              <span>Zero-Tracker Architecture</span>
            </span>
            <span>·</span>
            <a
              href="https://app.getkestrelcrm.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#DDD6FE] hover:underline"
            >
              Launch CRM Web App
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
