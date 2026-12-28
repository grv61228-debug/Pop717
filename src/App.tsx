/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, useCallback } from 'react';
import { PAGE_MAP } from './data/siteConfig';
import { BLOG_MAP } from './data/blogPosts';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { SeoHead } from './components/SeoHead';
import { HomePage } from './pages/HomePage';
import {
  AppDownloadPage,
  LoginPage,
  RegisterPage,
  AllAppsPage,
} from './pages/AccessPages';
import {
  GiftCodePage,
  GamesPage,
  LiveCasinoPage,
  AgentPage,
} from './pages/PlatformPages';
import {
  CustomerCarePage,
  DepositWithdrawalPage,
  ContactPage,
} from './pages/SupportPages';
import {
  AboutPage,
  ResponsibleGamingPage,
  PrivacyPolicyPage,
  DisclaimerPage,
  TermsPage,
} from './pages/LegalPages';
import {
  BlogPage,
  BlogArticlePage,
  FaqPage,
  SitemapPage,
  NotFoundPage,
} from './pages/ResourcePages';

function normalizePath(rawPath: string): string {
  if (!rawPath || rawPath === '/') return '/';
  const cleaned = rawPath.replace(/\/+$/, '');
  return cleaned.length === 0 ? '/' : cleaned;
}

export default function App() {
  const [currentPath, setCurrentPath] = useState<string>(() =>
    normalizePath(window.location.pathname),
  );

  useEffect(() => {
    const handlePopState = () => {
      setCurrentPath(normalizePath(window.location.pathname));
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const handleNavigate = useCallback((nextPath: string) => {
    const normalized = normalizePath(nextPath);
    if (normalized !== window.location.pathname) {
      window.history.pushState({}, '', normalized);
    }
    setCurrentPath(normalized);
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const blogPost = BLOG_MAP.get(currentPath);
  const pageMeta = PAGE_MAP.get(currentPath);
  const isNotFound = !blogPost && !pageMeta;

  const renderPage = () => {
    if (blogPost) {
      return <BlogArticlePage post={blogPost} onNavigate={handleNavigate} />;
    }

    switch (currentPath) {
      case '/':
        return <HomePage onNavigate={handleNavigate} />;
      case '/app-download':
        return <AppDownloadPage onNavigate={handleNavigate} />;
      case '/login':
        return <LoginPage onNavigate={handleNavigate} />;
      case '/register':
        return <RegisterPage onNavigate={handleNavigate} />;
      case '/gift-code':
        return <GiftCodePage onNavigate={handleNavigate} />;
      case '/all-apps':
        return <AllAppsPage onNavigate={handleNavigate} />;
      case '/games':
        return <GamesPage onNavigate={handleNavigate} />;
      case '/live-casino':
        return <LiveCasinoPage onNavigate={handleNavigate} />;
      case '/agent':
        return <AgentPage onNavigate={handleNavigate} />;
      case '/customer-care':
        return <CustomerCarePage onNavigate={handleNavigate} />;
      case '/deposit-withdrawal':
        return <DepositWithdrawalPage onNavigate={handleNavigate} />;
      case '/about':
        return <AboutPage onNavigate={handleNavigate} />;
      case '/responsible-gaming':
        return <ResponsibleGamingPage onNavigate={handleNavigate} />;
      case '/privacy-policy':
        return <PrivacyPolicyPage onNavigate={handleNavigate} />;
      case '/contact':
        return <ContactPage onNavigate={handleNavigate} />;
      case '/disclaimer':
        return <DisclaimerPage onNavigate={handleNavigate} />;
      case '/terms-and-conditions':
        return <TermsPage onNavigate={handleNavigate} />;
      case '/blog':
        return <BlogPage onNavigate={handleNavigate} />;
      case '/faq':
        return <FaqPage onNavigate={handleNavigate} />;
      case '/sitemap':
        return <SitemapPage onNavigate={handleNavigate} />;
      default:
        return <NotFoundPage onNavigate={handleNavigate} />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#f4f8ff] text-slate-900">
      <SeoHead
        path={currentPath}
        page={pageMeta}
        blogPost={blogPost}
        isNotFound={isNotFound}
      />
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:rounded-lg focus:bg-navy-900 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        Skip to main content
      </a>
      <Header currentPath={currentPath} onNavigate={handleNavigate} />
      <main id="main-content" className="flex-1">
        {renderPage()}
      </main>
      <Footer onNavigate={handleNavigate} />
    </div>
  );
}
