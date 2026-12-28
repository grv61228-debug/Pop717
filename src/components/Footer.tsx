import { FOOTER_GROUPS, SITE_CONFIG } from '../data/siteConfig';
import { SiteLink } from './Link';
import { Pop717LogoDp } from './Header';

interface FooterProps {
  onNavigate: (path: string) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="bg-navy-950 text-slate-300 border-t border-navy-800">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Brand Summary */}
          <div className="lg:col-span-4 space-y-4">
            <SiteLink
              to="/"
              onNavigate={onNavigate}
              className="inline-flex items-center gap-3 text-lg font-extrabold tracking-tight text-white"
            >
              <Pop717LogoDp size={38} />
              <span>{SITE_CONFIG.brandName}</span>
            </SiteLink>
            <p className="text-sm leading-relaxed text-slate-300 max-w-sm">
              {SITE_CONFIG.brandName} Hub on{' '}
              <span className="font-mono text-cyan-400">{SITE_CONFIG.displayDomain}</span>:
              app download, login, registration, gift codes, games, live tables, agent
              rewards, wallet guide, and customer care.
            </p>
            <p className="text-xs leading-relaxed text-slate-400 max-w-sm">
              18+ only. Real-money games carry financial risk. Play within limits. Help:
              Tele-MANAS 14416 (public helpline in India; verify local access).
            </p>
          </div>

          {/* Structured Link Directory */}
          <div className="lg:col-span-8 grid grid-cols-2 sm:grid-cols-4 gap-8">
            {FOOTER_GROUPS.map((group) => (
              <div key={group.title}>
                <h2 className="text-sm font-semibold text-white mb-4">
                  {group.title}
                </h2>
                <ul className="space-y-2.5">
                  {group.links.map((link) => (
                    <li key={link.path}>
                      <SiteLink
                        to={link.path}
                        onNavigate={onNavigate}
                        className="text-sm text-slate-300 hover:text-cyan-400 transition-colors"
                      >
                        {link.label}
                      </SiteLink>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-navy-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-slate-400">
          <p>
            &copy; {new Date().getFullYear()} {SITE_CONFIG.brandName} Hub ({SITE_CONFIG.displayDomain}). 18+ only &middot; Play responsibly.
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <a href="/sitemap.xml" className="hover:text-cyan-400 transition-colors font-mono">
              sitemap.xml
            </a>
            <span aria-hidden="true">·</span>
            <a href="/robots.txt" className="hover:text-cyan-400 transition-colors font-mono">
              robots.txt
            </a>
            <span aria-hidden="true">·</span>
            <span>Updated {SITE_CONFIG.lastUpdated}</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
