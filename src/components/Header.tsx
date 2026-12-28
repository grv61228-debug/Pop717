import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { PRIMARY_NAV_LINKS, FOOTER_GROUPS, SITE_ASSETS } from '../data/siteConfig';
import { SiteLink } from './Link';

interface HeaderProps {
  currentPath: string;
  onNavigate: (path: string) => void;
}

export function Pop717LogoDp({ size = 32 }: { size?: number }) {
  return (
    <img
      src={SITE_ASSETS.logoDp}
      alt="POP717 logo emblem"
      width={size}
      height={size}
      referrerPolicy="no-referrer"
      className="shrink-0 rounded-lg object-cover border border-amber-400/60 shadow-sm"
      style={{ width: size, height: size }}
    />
  );
}

export function Header({ currentPath, onNavigate }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    setMobileOpen(false);
  }, [currentPath]);

  useEffect(() => {
    if (!mobileOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [mobileOpen]);

  return (
    <header className="sticky top-0 z-40 w-full bg-white/95 backdrop-blur-md border-b border-slate-200/90 shadow-[0_1px_3px_rgba(11,37,69,0.04)]">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between gap-8">
          {/* Zone 1: Real POP717 DP + Wordmark */}
          <SiteLink
            to="/"
            onNavigate={onNavigate}
            className="flex items-center gap-2.5 text-lg font-extrabold tracking-tight text-navy-900 whitespace-nowrap shrink-0"
            aria-label="POP717 Home"
          >
            <Pop717LogoDp size={32} />
            <span>POP717</span>
          </SiteLink>

          {/* Zone 2: 5 concise single-line navigation links */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-7"
          >
            {PRIMARY_NAV_LINKS.map((link) => {
              const active = currentPath === link.path;
              return (
                <SiteLink
                  key={link.path}
                  to={link.path}
                  onNavigate={onNavigate}
                  aria-current={active ? 'page' : undefined}
                  className={`relative py-1 text-sm font-medium whitespace-nowrap shrink-0 transition-colors ${
                    active
                      ? 'text-cobalt-600 font-semibold after:absolute after:inset-x-0 after:-bottom-0.5 after:h-0.5 after:bg-cobalt-600'
                      : 'text-slate-700 hover:text-cobalt-600'
                  }`}
                >
                  {link.label}
                </SiteLink>
              );
            })}
          </nav>

          {/* Zone 3: Primary CTA button (matching video amber/gold highlight) + mobile menu toggle */}
          <div className="flex items-center gap-3 shrink-0">
            <SiteLink
              to="/sitemap"
              onNavigate={onNavigate}
              className="hidden md:inline-flex items-center justify-center rounded-full bg-gradient-to-r from-amber-400 to-amber-500 px-5 py-2 text-sm font-bold text-navy-950 whitespace-nowrap shrink-0 shadow-sm transition-all hover:from-amber-300 hover:to-amber-400"
            >
              Explore All
            </SiteLink>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation-drawer"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="inline-flex md:hidden h-11 w-11 items-center justify-center rounded-lg border border-slate-200 text-navy-900 hover:bg-slate-50 transition-colors"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div
          id="mobile-navigation-drawer"
          className="md:hidden border-t border-slate-200 bg-white max-h-[82vh] overflow-y-auto shadow-lg"
        >
          <div className="mx-auto max-w-6xl px-4 py-5 space-y-6">
            <div className="space-y-1">
              {PRIMARY_NAV_LINKS.map((link) => {
                const active = currentPath === link.path;
                return (
                  <SiteLink
                    key={link.path}
                    to={link.path}
                    onNavigate={onNavigate}
                    className={`flex items-center justify-between rounded-lg px-3 py-3 text-base font-medium transition-colors ${
                      active
                        ? 'bg-blue-50 text-cobalt-600'
                        : 'text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    <span>{link.label}</span>
                    {active && <span className="text-xs font-medium text-cobalt-600">Current</span>}
                  </SiteLink>
                );
              })}
            </div>

            <div className="border-t border-slate-200 pt-5 grid grid-cols-2 gap-6">
              {FOOTER_GROUPS.map((group) => (
                <div key={group.title}>
                  <p className="text-xs font-semibold text-slate-500 mb-2">
                    {group.title}
                  </p>
                  <ul className="space-y-2">
                    {group.links.map((item) => (
                      <li key={item.path}>
                        <SiteLink
                          to={item.path}
                          onNavigate={onNavigate}
                          className={`block py-0.5 text-sm transition-colors ${
                            currentPath === item.path
                              ? 'font-semibold text-cobalt-600'
                              : 'text-slate-600 hover:text-navy-900'
                          }`}
                        >
                          {item.label}
                        </SiteLink>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
