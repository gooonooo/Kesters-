import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowRight, ShieldCheck, Database } from 'lucide-react';
import { CRM_APP_DEMO_URL, CRM_APP_URL } from '../config/pricing';

interface NavbarProps {
  currentPath: string;
  onNavigate: (path: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ currentPath, onNavigate }) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  // Close mobile drawer on route change or ESC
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

  // Prevent background scroll when mobile drawer is open
  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
  }, [mobileOpen]);

  const navLinks = [
    { label: 'Home', path: '/', isExternal: false },
    { label: 'Features', path: '/features', isExternal: false },
    { label: 'Pricing', path: '/pricing', isExternal: false },
    { label: 'Live Demo', path: CRM_APP_DEMO_URL, isExternal: true },
    { label: 'Setup Guides', path: '/docs', isExternal: false },
    { label: 'Contact', path: '/contact', isExternal: false },
  ];

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    e.preventDefault();
    onNavigate(path);
  };

  return (
    <>
      <header className="sticky top-0 z-40 w-full kestrel-nav-glass transition-all">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Brand Wordmark */}
          <a
            href="/"
            onClick={(e) => handleLinkClick(e, '/')}
            className="flex items-center gap-2.5 text-[#09090B] hover:opacity-90 transition-opacity whitespace-nowrap shrink-0"
          >
            <div className="w-8 h-8 rounded-lg bg-[#6D28D9] flex items-center justify-center text-white font-black text-base shadow-xs">
              K
            </div>
            <span className="font-extrabold text-lg tracking-tight text-[#09090B]">
              Kestrel <span className="text-[#6D28D9]">CRM</span>
            </span>
          </a>

          {/* Zone 2: 6 Clean Single-line Navigation Links (Desktop >= 1024px) */}
          <nav className="hidden lg:flex items-center gap-6 text-sm font-medium text-[#3F3F46]">
            {navLinks.map((link) => {
              const active = !link.isExternal && currentPath === link.path;
              if (link.isExternal) {
                return (
                  <a
                    key={link.path}
                    href={link.path}
                    className="hover:text-[#09090B] transition-colors whitespace-nowrap shrink-0 py-1"
                  >
                    {link.label}
                  </a>
                );
              }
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

          {/* Zone 3: 1 Primary CTA Button + Mobile Hamburger */}
          <div className="flex items-center gap-3 shrink-0">
            <a
              href={CRM_APP_URL}
              className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-[#6D28D9] hover:bg-[#5B21B6] rounded-xl transition-all shadow-xs hover:shadow-sm whitespace-nowrap shrink-0"
            >
              <span>Get Started</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </a>

            {/* Mobile Hamburger Trigger (< 1024px) */}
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
          {/* Backdrop */}
          <div
            className="fixed inset-0 bg-black/40 backdrop-blur-xs transition-opacity"
            onClick={() => setMobileOpen(false)}
          />

          {/* Drawer Panel */}
          <div className="fixed inset-y-0 right-0 w-full max-w-xs bg-[#FFFFFF] shadow-xl p-6 flex flex-col justify-between overflow-y-auto">
            <div>
              <div className="flex items-center justify-between pb-4 border-b border-[#E4E4E7] mb-6">
                <div className="flex items-center gap-2">
                  <div className="w-7 h-7 rounded-lg bg-[#6D28D9] flex items-center justify-center text-white font-bold text-sm">
                    K
                  </div>
                  <span className="font-extrabold text-base tracking-tight text-[#09090B]">
                    Kestrel <span className="text-[#6D28D9]">CRM</span>
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setMobileOpen(false)}
                  className="p-1.5 text-[#71717A] hover:text-[#09090B] rounded-lg"
                  aria-label="Close menu"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <nav className="flex flex-col gap-2">
                {navLinks.map((link) => {
                  const active = !link.isExternal && currentPath === link.path;
                  if (link.isExternal) {
                    return (
                      <a
                        key={link.path}
                        href={link.path}
                        onClick={() => setMobileOpen(false)}
                        className="px-3 py-2.5 rounded-lg text-sm font-semibold transition-colors text-[#3F3F46] hover:bg-[#FAFAFA] hover:text-[#09090B]"
                      >
                        {link.label}
                      </a>
                    );
                  }
                  return (
                    <a
                      key={link.path}
                      href={link.path}
                      onClick={(e) => {
                        handleLinkClick(e, link.path);
                        setMobileOpen(false);
                      }}
                      className={`px-3 py-2.5 rounded-lg text-sm font-semibold transition-colors ${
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
                  href={CRM_APP_URL}
                  onClick={() => setMobileOpen(false)}
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-[#6D28D9] hover:bg-[#5B21B6] rounded-xl transition-all shadow-xs"
                >
                  <span>Get Started Upfront</span>
                  <ArrowRight className="w-4 h-4" />
                </a>

                <a
                  href={CRM_APP_DEMO_URL}
                  onClick={() => setMobileOpen(false)}
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold text-[#09090B] bg-[#FAFAFA] hover:bg-[#F4F4F5] border border-[#E4E4E7] rounded-xl transition-all"
                >
                  <span>Try Interactive Demo</span>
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
