import React, { useState, useEffect } from 'react';
import { Menu, X, Play, ShieldCheck } from 'lucide-react';
import { CRM_APP_DEMO_URL, CRM_APP_URL } from '../config/pricing';
import { BrandLogo } from './BrandLogo';

interface NavbarProps {
  currentPath: string;
  onNavigate: (path: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ currentPath, onNavigate }) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    setMobileOpen(false);
  }, [currentPath]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const navLinks = [
    { label: 'Home', path: '/' },
    { label: 'Features', path: '/features' },
    { label: 'Pricing', path: '/pricing' },
    { label: 'About', path: '/about' },
    { label: 'Docs', path: '/docs' },
    { label: 'Contact', path: '/contact' },
  ];

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    e.preventDefault();
    onNavigate(path);
  };

  return (
    <>
      <header className="sticky top-0 z-40 w-full veylo-nav-glass transition-all">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-6">
          {/* Zone 1: Brand Wordmark & Bird Icon */}
          <a
            href="/"
            onClick={(e) => handleLinkClick(e, '/')}
            className="hover:opacity-95 transition-opacity whitespace-nowrap shrink-0"
            aria-label="Veylo CRM Home"
          >
            <BrandLogo variant="light" />
          </a>

          {/* Zone 2: Concise Single-Line Text Navigation Links (Desktop >= 1024px) */}
          <nav className="hidden lg:flex items-center gap-7 text-sm font-medium text-[#3F3F46]" aria-label="Main navigation">
            {navLinks.map((link) => {
              const active = (currentPath.replace(/\/$/, '') || '/') === link.path;
              return (
                <a
                  key={link.path}
                  href={link.path}
                  onClick={(e) => handleLinkClick(e, link.path)}
                  className={`transition-colors whitespace-nowrap shrink-0 py-1 ${
                    active
                      ? 'text-[#6D28D9] font-bold border-b-2 border-[#6D28D9]'
                      : 'hover:text-[#09090B]'
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
          </nav>

          {/* Zone 3: Sticky "Start Free Demo" Aura Primary Button + Mobile Hamburger */}
          <div className="flex items-center gap-2.5 shrink-0">
            <a
              href={CRM_APP_DEMO_URL}
              className="veylo-aura-cta veylo-blue-glow inline-flex items-center gap-1.5 px-3.5 sm:px-4 py-2 text-xs sm:text-sm font-bold text-white bg-[#2563EB] hover:bg-[#1D4ED8] rounded-xl whitespace-nowrap shrink-0"
            >
              <Play className="w-3.5 h-3.5 fill-white" />
              <span>Start Free Demo</span>
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Toggle navigation menu"
              className="lg:hidden p-2 text-[#3F3F46] hover:text-[#09090B] rounded-lg hover:bg-[#FAFAFA] transition-colors"
            >
              {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </header>

      {/* Slide-over Mobile Drawer (< 1024px) */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div
            className="fixed inset-0 bg-slate-950/45 backdrop-blur-xs transition-opacity"
            onClick={() => setMobileOpen(false)}
          />

          <div className="fixed inset-y-0 right-0 w-full max-w-xs bg-[#FFFFFF] shadow-2xl p-6 flex flex-col justify-between overflow-y-auto">
            <div>
              <div className="flex items-center justify-between pb-4 border-b border-[#E4E4E7] mb-6">
                <a
                  href="/"
                  onClick={(e) => {
                    handleLinkClick(e, '/');
                    setMobileOpen(false);
                  }}
                  aria-label="Veylo CRM Home"
                >
                  <BrandLogo variant="light" />
                </a>
                <button
                  type="button"
                  onClick={() => setMobileOpen(false)}
                  className="p-1.5 text-[#71717A] hover:text-[#09090B] rounded-lg"
                  aria-label="Close menu"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <nav className="flex flex-col gap-1.5">
                {navLinks.map((link) => {
                  const active = (currentPath.replace(/\/$/, '') || '/') === link.path;
                  return (
                    <a
                      key={link.path}
                      href={link.path}
                      onClick={(e) => {
                        handleLinkClick(e, link.path);
                        setMobileOpen(false);
                      }}
                      className={`px-3.5 py-2.5 rounded-xl text-sm font-semibold transition-colors ${
                        active
                          ? 'bg-[#F5F3FF] text-[#6D28D9]'
                          : 'text-[#3F3F46] hover:bg-[#FAFAFA] hover:text-[#09090B]'
                      }`}
                    >
                      {link.label}
                    </a>
                  );
                })}
              </nav>

              <div className="mt-6 pt-6 border-t border-[#E4E4E7] space-y-3">
                <a
                  href={CRM_APP_DEMO_URL}
                  onClick={() => setMobileOpen(false)}
                  className="veylo-aura-cta w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-bold text-white bg-[#2563EB] hover:bg-[#1D4ED8] rounded-xl shadow-xs"
                >
                  <Play className="w-4 h-4 fill-white" />
                  <span>Start Free Demo</span>
                </a>

                <a
                  href={CRM_APP_URL}
                  onClick={() => setMobileOpen(false)}
                  className="veylo-aura-cta w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-[#6D28D9] hover:bg-[#5B21B6] rounded-xl shadow-xs"
                >
                  <span>Get Veylo CRM</span>
                </a>
              </div>
            </div>

            <div className="pt-6 border-t border-[#E4E4E7] text-xs text-[#71717A] space-y-1">
              <div className="flex items-center gap-1.5 text-[#10B981] font-medium">
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>Zero Auto-Renew Traps</span>
              </div>
              <p>Pay once for 1–4 years. Keep 100% data custody in your private cloud.</p>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
