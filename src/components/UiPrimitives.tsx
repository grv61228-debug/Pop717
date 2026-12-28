import { useState } from 'react';
import type { ReactNode } from 'react';
import { ChevronDown, ChevronRight, ArrowRight, Info } from 'lucide-react';
import { PAGE_MAP, SITE_CONFIG } from '../data/siteConfig';
import { BLOG_MAP } from '../data/blogPosts';
import type { FaqItem } from '../data/faqs';
import { SiteLink } from './Link';

interface PageHeaderProps {
  breadcrumbLabel: string;
  parentBreadcrumb?: { label: string; path: string };
  title: string;
  intro: string;
  metaText?: string;
  onNavigate: (path: string) => void;
}

export function PageHeader({
  breadcrumbLabel,
  parentBreadcrumb,
  title,
  intro,
  metaText,
  onNavigate,
}: PageHeaderProps) {
  return (
    <section className="bg-gradient-to-b from-slate-100/90 via-white to-white border-b border-slate-200">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 pt-10 pb-12">
        <nav aria-label="Breadcrumb" className="mb-5">
          <ol className="flex flex-wrap items-center gap-1.5 text-xs font-medium text-slate-500">
            <li>
              <SiteLink to="/" onNavigate={onNavigate} className="hover:text-navy-900 transition-colors">
                POP717 Home
              </SiteLink>
            </li>
            {parentBreadcrumb && (
              <>
                <li aria-hidden="true">
                  <ChevronRight className="h-3.5 w-3.5 text-slate-400" />
                </li>
                <li>
                  <SiteLink
                    to={parentBreadcrumb.path}
                    onNavigate={onNavigate}
                    className="hover:text-navy-900 transition-colors"
                  >
                    {parentBreadcrumb.label}
                  </SiteLink>
                </li>
              </>
            )}
            <li aria-hidden="true">
              <ChevronRight className="h-3.5 w-3.5 text-slate-400" />
            </li>
            <li className="text-navy-900" aria-current="page">
              {breadcrumbLabel}
            </li>
          </ol>
        </nav>

        <h1 className="text-3xl sm:text-4xl lg:text-[2.65rem] font-extrabold tracking-tight text-navy-900 leading-[1.15] max-w-4xl">
          {title}
        </h1>
        <p className="mt-4 text-base sm:text-lg leading-relaxed text-slate-600 max-w-3xl">
          {intro}
        </p>
        <div className="mt-5 flex flex-wrap items-center gap-2 text-xs text-slate-500">
          <span>{metaText ?? 'Informational guide'}</span>
          <span aria-hidden="true">·</span>
          <span>Updated {SITE_CONFIG.lastUpdated}</span>
          <span aria-hidden="true">·</span>
          <span>Domain: {SITE_CONFIG.displayDomain}</span>
        </div>
      </div>
    </section>
  );
}

interface SectionHeadingProps {
  index?: string;
  title: string;
  subtitle?: string;
}

export function SectionHeading({ index, title, subtitle }: SectionHeadingProps) {
  return (
    <div className="mb-8">
      <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-navy-900 leading-tight">
        {index ? (
          <span className="text-cyan-700 font-semibold tabular-nums mr-2.5">
            {index}.
          </span>
        ) : null}
        {title}
      </h2>
      {subtitle && (
        <p className="mt-2.5 text-base leading-relaxed text-slate-600 max-w-3xl">
          {subtitle}
        </p>
      )}
    </div>
  );
}

interface PlaceholderNoticeProps {
  title: string;
  children: ReactNode;
}

export function PlaceholderNotice({ title, children }: PlaceholderNoticeProps) {
  return (
    <div className="rounded-xl border border-cyan-200 bg-cyan-50/60 p-5 sm:p-6">
      <div className="flex items-start gap-3">
        <Info className="h-5 w-5 text-cyan-700 shrink-0 mt-0.5" aria-hidden="true" />
        <div className="space-y-1.5 text-sm leading-relaxed text-slate-700">
          <p className="font-semibold text-navy-900">{title}</p>
          <div>{children}</div>
        </div>
      </div>
    </div>
  );
}

interface InfoTableProps {
  headers: string[];
  rows: Array<Array<string | ReactNode>>;
  caption?: string;
}

export function InfoTable({ headers, rows, caption }: InfoTableProps) {
  return (
    <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white">
      <table className="w-full text-left border-collapse">
        {caption && <caption className="sr-only">{caption}</caption>}
        <thead>
          <tr className="bg-navy-900 text-white">
            {headers.map((header) => (
              <th
                key={header}
                scope="col"
                className="px-5 py-3.5 text-sm font-semibold whitespace-nowrap"
              >
                {header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-200 text-sm">
          {rows.map((row, idx) => (
            <tr key={idx} className="hover:bg-slate-50/80 transition-colors">
              {row.map((cell, cIdx) => (
                <td
                  key={cIdx}
                  className={`px-5 py-3.5 align-top leading-relaxed ${
                    cIdx === 0
                      ? 'font-semibold text-navy-900 whitespace-nowrap'
                      : 'text-slate-600'
                  } tabular-nums`}
                >
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

interface FaqAccordionProps {
  items: FaqItem[];
  defaultOpenId?: string;
}

export function FaqAccordion({ items, defaultOpenId }: FaqAccordionProps) {
  const [openId, setOpenId] = useState<string | null>(defaultOpenId ?? items[0]?.id ?? null);

  return (
    <div className="divide-y divide-slate-200 rounded-xl border border-slate-200 bg-white overflow-hidden">
      {items.map((item) => {
        const isOpen = openId === item.id;
        return (
          <div key={item.id}>
            <button
              type="button"
              onClick={() => setOpenId(isOpen ? null : item.id)}
              aria-expanded={isOpen}
              className="flex w-full items-center justify-between gap-4 px-5 sm:px-6 py-4 text-left hover:bg-slate-50 transition-colors"
            >
              <span className="text-base font-semibold text-navy-900 leading-snug">
                {item.question}
              </span>
              <ChevronDown
                className={`h-5 w-5 text-cyan-700 shrink-0 transition-transform duration-200 ${
                  isOpen ? 'rotate-180' : ''
                }`}
                aria-hidden="true"
              />
            </button>
            {isOpen && (
              <div className="px-5 sm:px-6 pb-5 pt-0.5 text-sm sm:text-base leading-relaxed text-slate-600 max-w-3xl">
                {item.answer}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}

interface RelatedLinksProps {
  paths: string[];
  onNavigate: (path: string) => void;
  title?: string;
}

export function RelatedLinks({
  paths,
  onNavigate,
  title = 'Related Pages & Resources',
}: RelatedLinksProps) {
  const resolved = paths
    .map((path) => {
      const page = PAGE_MAP.get(path);
      if (page) {
        return { path: page.path, title: page.navLabel, summary: page.shortSummary, category: page.category };
      }
      const post = BLOG_MAP.get(path);
      if (post) {
        return { path: post.path, title: post.title, summary: post.summary, category: post.category };
      }
      return null;
    })
    .filter((item): item is NonNullable<typeof item> => item !== null);

  if (resolved.length === 0) return null;

  return (
    <section className="mt-14 pt-10 border-t border-slate-200">
      <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-navy-900 mb-6">
        {title}
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {resolved.map((item) => (
          <SiteLink
            key={item.path}
            to={item.path}
            onNavigate={onNavigate}
            className="group flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 transition-colors hover:border-cyan-500"
          >
            <div>
              <p className="text-xs font-medium text-slate-500">{item.category}</p>
              <h3 className="mt-1.5 text-base font-semibold text-navy-900 group-hover:text-cyan-700 transition-colors">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                {item.summary}
              </p>
            </div>
            <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-cobalt-600 group-hover:text-cyan-700">
              Read guide
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
            </span>
          </SiteLink>
        ))}
      </div>
    </section>
  );
}
