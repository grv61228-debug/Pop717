import { useState, useMemo } from 'react';
import { ArrowRight, ArrowLeft, Search, FileCode2, FileText } from 'lucide-react';
import { PAGE_MAP, SITE_PAGES, SITE_CONFIG } from '../data/siteConfig';
import type { PageCategory } from '../data/siteConfig';
import { BLOG_POSTS } from '../data/blogPosts';
import type { BlogPost } from '../data/blogPosts';
import { FAQ_ITEMS } from '../data/faqs';
import type { FaqItem } from '../data/faqs';
import { SiteLink } from '../components/Link';
import {
  FaqAccordion,
  PageHeader,
  RelatedLinks,
} from '../components/UiPrimitives';

interface PageProps {
  onNavigate: (path: string) => void;
}

export function BlogPage({ onNavigate }: PageProps) {
  const meta = PAGE_MAP.get('/blog')!;
  return (
    <div>
      <PageHeader
        breadcrumbLabel={meta.navLabel}
        title={meta.pageTitle}
        intro="Original, non-promotional guides written to help visitors verify links, protect accounts, review mobile install safety, and check wallet rules before transacting."
        metaText={`${BLOG_POSTS.length} published guides`}
        onNavigate={onNavigate}
      />

      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {BLOG_POSTS.map((post) => (
            <SiteLink
              key={post.slug}
              to={post.path}
              onNavigate={onNavigate}
              className="group rounded-2xl border border-slate-200 bg-white p-7 flex flex-col justify-between transition-colors hover:border-cyan-500"
            >
              <div>
                <p className="text-xs text-slate-500">
                  <span>{post.category}</span>
                  <span aria-hidden="true"> · </span>
                  <span>{post.publishedDate}</span>
                  <span aria-hidden="true"> · </span>
                  <span>{post.readTime}</span>
                </p>
                <h2 className="mt-2.5 text-xl font-bold text-navy-900 group-hover:text-cyan-700 transition-colors leading-snug">
                  {post.title}
                </h2>
                <p className="mt-3 text-sm sm:text-base leading-relaxed text-slate-600">
                  {post.summary}
                </p>
              </div>
              <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-cobalt-600 group-hover:text-cyan-700">
                Read full guide
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
              </span>
            </SiteLink>
          ))}
        </div>
      </div>
    </div>
  );
}

interface BlogArticlePageProps {
  post: BlogPost;
  onNavigate: (path: string) => void;
}

export function BlogArticlePage({ post, onNavigate }: BlogArticlePageProps) {
  return (
    <div>
      <PageHeader
        breadcrumbLabel={post.category}
        parentBreadcrumb={{ label: 'Blog', path: '/blog' }}
        title={post.title}
        intro={post.summary}
        metaText={`${post.category} · ${post.readTime}`}
        onNavigate={onNavigate}
      />

      <article className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-12 space-y-10">
        {post.sections.map((section) => (
          <section key={section.heading} className="space-y-4">
            <h2 className="text-2xl font-bold tracking-tight text-navy-900">
              {section.heading}
            </h2>
            {section.paragraphs.map((p) => (
              <p key={p} className="text-base leading-relaxed text-slate-700">
                {p}
              </p>
            ))}
            {section.bullets && (
              <ul className="space-y-2.5 pl-5 list-disc text-base leading-relaxed text-slate-700">
                {section.bullets.map((bullet) => (
                  <li key={bullet}>{bullet}</li>
                ))}
              </ul>
            )}
          </section>
        ))}

        <div className="pt-6 border-t border-slate-200">
          <SiteLink
            to="/blog"
            onNavigate={onNavigate}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-cobalt-600 hover:text-cyan-700"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Back to all Blog guides
          </SiteLink>
        </div>

        <RelatedLinks paths={post.relatedPaths} onNavigate={onNavigate} title="Continue Reading" />
      </article>
    </div>
  );
}

const FAQ_CATEGORIES: Array<'All' | FaqItem['category']> = [
  'All',
  'General',
  'App & Install',
  'Account & Login',
  'Gift Codes',
  'Wallet & Safety',
];

export function FaqPage({ onNavigate }: PageProps) {
  const meta = PAGE_MAP.get('/faq')!;
  const [selectedCategory, setSelectedCategory] = useState<'All' | FaqItem['category']>('All');
  const [query, setQuery] = useState('');

  const filteredFaqs = useMemo(() => {
    const q = query.trim().toLowerCase();
    return FAQ_ITEMS.filter((item) => {
      const catMatch = selectedCategory === 'All' || item.category === selectedCategory;
      const textMatch =
        !q ||
        item.question.toLowerCase().includes(q) ||
        item.answer.toLowerCase().includes(q);
      return catMatch && textMatch;
    });
  }, [selectedCategory, query]);

  return (
    <div>
      <PageHeader
        breadcrumbLabel={meta.navLabel}
        title={meta.pageTitle}
        intro="Search or filter clear answers covering POP717 app installation, login issues, gift code verification, wallet precautions, customer support, and responsible gaming."
        metaText={`${FAQ_ITEMS.length} answers`}
        onNavigate={onNavigate}
      />

      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-12 space-y-8">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          {/* Interactive Category Filter Buttons */}
          <div
            role="tablist"
            aria-label="Filter FAQ by category"
            className="flex flex-wrap items-center gap-1.5 rounded-xl bg-slate-100 p-1.5"
          >
            {FAQ_CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(category)}
                  className={`rounded-lg px-3 py-1.5 text-xs sm:text-sm font-medium whitespace-nowrap transition-colors ${
                    active
                      ? 'bg-white text-navy-900 shadow-sm'
                      : 'text-slate-600 hover:text-navy-900'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          {/* Search Input */}
          <div className="relative w-full lg:w-72">
            <Search
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search questions..."
              aria-label="Search FAQ questions"
              className="w-full rounded-lg border border-slate-300 bg-white pl-9 pr-3.5 py-2 text-sm text-navy-900 focus:border-cyan-600 focus:outline-none"
            />
          </div>
        </div>

        {filteredFaqs.length > 0 ? (
          <FaqAccordion items={filteredFaqs} defaultOpenId={filteredFaqs[0].id} />
        ) : (
          <div className="rounded-xl border border-slate-200 bg-white p-10 text-center space-y-3">
            <p className="text-base font-semibold text-navy-900">
              No matching FAQ entries found
            </p>
            <p className="text-sm text-slate-600">
              Try clearing your search term or switching to the &ldquo;All&rdquo; category.
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery('');
                setSelectedCategory('All');
              }}
              className="inline-flex items-center justify-center rounded-lg bg-navy-900 px-4 py-2 text-sm font-semibold text-white hover:bg-navy-800 transition-colors"
            >
              Reset filters
            </button>
          </div>
        )}

        <RelatedLinks paths={meta.relatedPaths} onNavigate={onNavigate} />
      </div>
    </div>
  );
}

const CATEGORY_ORDER: PageCategory[] = [
  'Core Hub',
  'Account & Access',
  'Games & Programs',
  'Payments & Support',
  'Resources',
  'Legal & Policies',
];

export function SitemapPage({ onNavigate }: PageProps) {
  const meta = PAGE_MAP.get('/sitemap')!;
  return (
    <div>
      <PageHeader
        breadcrumbLabel={meta.navLabel}
        title={meta.pageTitle}
        intro={`Complete crawlable directory of all ${SITE_PAGES.length} core pages and ${BLOG_POSTS.length} blog guides published on ${SITE_CONFIG.displayDomain}.`}
        metaText="Directory & XML links"
        onNavigate={onNavigate}
      />

      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-12 space-y-12">
        <div className="flex flex-wrap items-center gap-4 rounded-xl border border-slate-200 bg-white p-5">
          <span className="text-sm font-semibold text-navy-900">Technical Crawler Files:</span>
          <a
            href="/sitemap.xml"
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 px-3.5 py-1.5 text-xs font-mono font-medium text-navy-900 hover:border-cyan-600 transition-colors"
          >
            <FileCode2 className="h-3.5 w-3.5 text-cyan-700" aria-hidden="true" />
            /sitemap.xml
          </a>
          <a
            href="/robots.txt"
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 px-3.5 py-1.5 text-xs font-mono font-medium text-navy-900 hover:border-cyan-600 transition-colors"
          >
            <FileText className="h-3.5 w-3.5 text-cyan-700" aria-hidden="true" />
            /robots.txt
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {CATEGORY_ORDER.map((category) => {
            const items = SITE_PAGES.filter((p) => p.category === category);
            return (
              <section
                key={category}
                className="rounded-xl border border-slate-200 bg-white p-6 space-y-4"
              >
                <h2 className="text-lg font-bold text-navy-900 border-b border-slate-100 pb-3">
                  {category}
                </h2>
                <ul className="space-y-3">
                  {items.map((page) => (
                    <li key={page.path}>
                      <SiteLink
                        to={page.path}
                        onNavigate={onNavigate}
                        className="group block"
                      >
                        <p className="text-sm font-semibold text-cobalt-600 group-hover:text-cyan-700 transition-colors">
                          {page.navLabel}
                        </p>
                        <p className="text-xs font-mono text-slate-400 mt-0.5">
                          {page.path}
                        </p>
                      </SiteLink>
                    </li>
                  ))}
                </ul>
              </section>
            );
          })}
        </div>

        <section className="rounded-xl border border-slate-200 bg-white p-6 space-y-4">
          <h2 className="text-lg font-bold text-navy-900 border-b border-slate-100 pb-3">
            Published Blog Guides
          </h2>
          <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {BLOG_POSTS.map((post) => (
              <li key={post.path}>
                <SiteLink to={post.path} onNavigate={onNavigate} className="group block">
                  <p className="text-sm font-semibold text-cobalt-600 group-hover:text-cyan-700 transition-colors">
                    {post.title}
                  </p>
                  <p className="text-xs font-mono text-slate-400 mt-0.5">{post.path}</p>
                </SiteLink>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}

export function NotFoundPage({ onNavigate }: PageProps) {
  return (
    <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 py-24 text-center space-y-6">
      <p className="text-sm font-mono font-semibold text-cyan-700">404</p>
      <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-navy-900">
        Page Not Found
      </h1>
      <p className="text-base text-slate-600">
        The address you opened does not match an active page on{' '}
        <span className="font-mono">{SITE_CONFIG.displayDomain}</span>. Browse the full
        directory or return to the homepage.
      </p>
      <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
        <SiteLink
          to="/"
          onNavigate={onNavigate}
          className="inline-flex items-center justify-center rounded-lg bg-navy-900 px-5 py-2.5 text-sm font-semibold text-white hover:bg-navy-800 transition-colors"
        >
          Go to Homepage
        </SiteLink>
        <SiteLink
          to="/sitemap"
          onNavigate={onNavigate}
          className="inline-flex items-center justify-center rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-navy-900 hover:border-cyan-600 transition-colors"
        >
          Open HTML Sitemap
        </SiteLink>
      </div>
    </div>
  );
}
