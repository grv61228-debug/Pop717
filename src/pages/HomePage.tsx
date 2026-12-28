import { useState } from 'react';
import { ArrowRight, ChevronDown, ZoomIn } from 'lucide-react';
import {
  SITE_ASSETS,
  SITE_CONFIG,
  STUDIO_GAME_COUNTS,
} from '../data/siteConfig';
import { FAQ_ITEMS, HOME_FAQ_IDS } from '../data/faqs';
import { SiteLink } from '../components/Link';
import { Pop717LogoDp } from '../components/Header';
import { FaqAccordion } from '../components/UiPrimitives';
import { PosterModal } from '../components/PosterModal';

interface HomePageProps {
  onNavigate: (path: string) => void;
}

const SCREEN_TABS = [
  { key: 'home', label: 'Home Screen', src: SITE_ASSETS.screens.home, alt: 'POP717 mobile home screen showing Download APP bar, Login button, search, provider tabs, and Popular games' },
  { key: 'menu', label: 'Side Menu', src: SITE_ASSETS.screens.menu, alt: 'POP717 side menu showing Gift Code, VIP, and 24 game providers' },
  { key: 'mine', label: 'Mine & VIP', src: SITE_ASSETS.screens.mine, alt: 'POP717 Mine profile screen showing VIP 0, balance, Deposit, Withdraw, Support, Reports, Invite, Redeem Code, Security Center, My Orders, and Language' },
  { key: 'events', label: 'Events', src: SITE_ASSETS.screens.events, alt: 'POP717 Events screen showing VIP, History, and Pending tabs with date filter' },
] as const;

export function HomePage({ onNavigate }: HomePageProps) {
  const [activeScreen, setActiveScreen] = useState<(typeof SCREEN_TABS)[number]>(SCREEN_TABS[0]);
  const [tocOpen, setTocOpen] = useState(false);
  const [zoomed, setZoomed] = useState<{ src: string; alt: string; caption?: string } | null>(null);

  const homeFaqs = FAQ_ITEMS.filter((item) => HOME_FAQ_IDS.includes(item.id));

  return (
    <div className="bg-[#f4f8ff]">
      {/* HERO CARD (matching competitor blue/white hero structure + real POP717 DP) */}
      <section className="mx-auto max-w-5xl px-4 sm:px-6 pt-8 pb-6">
        <div className="relative overflow-hidden rounded-3xl border border-blue-200/80 bg-gradient-to-b from-[#edf5ff] via-white to-[#f5faff] px-6 py-10 sm:px-10 sm:py-12 shadow-[0_12px_40px_rgba(29,78,216,0.08)]">
          {/* Subtle decorative radial corner wash */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full bg-cyan-300/20 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-24 -left-24 h-64 w-64 rounded-full bg-blue-300/20 blur-3xl"
          />

          <div className="relative space-y-6">
            {/* Brand DP + Title */}
            <div className="flex flex-col sm:flex-row sm:items-center gap-4">
              <Pop717LogoDp size={68} />
              <div>
                <p className="text-xs font-semibold text-blue-700 tracking-wide">
                  POP717 HUB &middot; {SITE_CONFIG.displayDomain}
                </p>
                <h1 className="mt-1 text-3xl sm:text-4xl lg:text-[2.65rem] font-extrabold tracking-tight text-navy-900 leading-[1.12]">
                  POP717 (Pop 717): App Download, Login, Gift Code &amp; Games 2026
                </h1>
              </div>
            </div>

            {/* Intro copy matching structure with original phrasing & internal links */}
            <div className="space-y-3 text-base leading-relaxed text-slate-700 max-w-3xl">
              <p>
                <strong>POP717</strong> (also searched as <strong>Pop 717</strong>) is a
                slots-and-live-casino app hub for players in India: around 2,785 games from 24
                studios, 138{' '}
                <SiteLink to="/live-casino" onNavigate={onNavigate} className="font-semibold text-blue-700 hover:underline">
                  live dealer
                </SiteLink>{' '}
                tables, crash games, Teen Patti, and fishing—all with English and Hindi language
                switching inside the app. This guide covers how to install the app safely, how
                username login works, where Gift Code sits, how Agent rewards work, and how to
                stay safe when checking deposits and support.
              </p>
              <p className="text-sm sm:text-base text-slate-600">
                Jump straight to the{' '}
                <SiteLink to="/app-download" onNavigate={onNavigate} className="font-medium text-blue-700 hover:underline">
                  POP717 app download
                </SiteLink>
                ,{' '}
                <SiteLink to="/login" onNavigate={onNavigate} className="font-medium text-blue-700 hover:underline">
                  POP717 login
                </SiteLink>
                ,{' '}
                <SiteLink to="/register" onNavigate={onNavigate} className="font-medium text-blue-700 hover:underline">
                  POP717 register
                </SiteLink>
                ,{' '}
                <SiteLink to="/gift-code" onNavigate={onNavigate} className="font-medium text-blue-700 hover:underline">
                  gift code page
                </SiteLink>
                ,{' '}
                <SiteLink to="/deposit-withdrawal" onNavigate={onNavigate} className="font-medium text-blue-700 hover:underline">
                  deposit &amp; withdrawal
                </SiteLink>
                ,{' '}
                <SiteLink to="/agent" onNavigate={onNavigate} className="font-medium text-blue-700 hover:underline">
                  agent rewards
                </SiteLink>
                , or{' '}
                <SiteLink to="/customer-care" onNavigate={onNavigate} className="font-medium text-blue-700 hover:underline">
                  customer care
                </SiteLink>
                .
              </p>
            </div>

            {/* 4 Key Stat Tiles (matching competitor layout) */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3.5 pt-2">
              {[
                { value: '2,785', label: 'Games' },
                { value: '24', label: 'Studios' },
                { value: '138', label: 'Live tables' },
                { value: '₹999', label: 'Signup bonus up to' },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-xl border border-blue-100 bg-white px-4 py-4 text-center shadow-[0_2px_10px_rgba(11,37,69,0.04)]"
                >
                  <p className="text-2xl sm:text-3xl font-extrabold text-cobalt-600 tabular-nums">
                    {stat.value}
                  </p>
                  <p className="mt-1 text-xs sm:text-sm font-medium text-slate-500">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>

            {/* Primary CTA Buttons */}
            <div className="flex flex-wrap items-center justify-center sm:justify-start gap-3 pt-2">
              <SiteLink
                to="/register"
                onNavigate={onNavigate}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#0284c7] to-[#2563eb] px-6 py-3 text-sm font-bold text-white shadow-md transition-all hover:from-[#0369a1] hover:to-[#1d4ed8] whitespace-nowrap"
              >
                Explore POP717
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </SiteLink>
              <SiteLink
                to="/app-download"
                onNavigate={onNavigate}
                className="inline-flex items-center justify-center rounded-full border border-blue-200 bg-white px-6 py-3 text-sm font-bold text-navy-900 shadow-sm transition-colors hover:border-blue-400 hover:bg-blue-50/40 whitespace-nowrap"
              >
                POP717 App Download
              </SiteLink>
            </div>
            <p className="text-[11px] text-slate-500">
              Stats reflect the POP717 reference app screens and posters supplied by the site owner. Always confirm live offers, terms, and official destination URL inside the app.
            </p>
          </div>
        </div>
      </section>

      {/* REAL INTERACTIVE PHONE PREVIEW (replaces competitor's slow blank spinner iframe!) */}
      <section className="mx-auto max-w-5xl px-4 sm:px-6 py-6">
        <div className="rounded-3xl border border-slate-200 bg-white px-5 py-8 sm:p-10 shadow-sm flex flex-col items-center">
          <div className="text-center mb-5 space-y-1">
            <p className="text-xs font-bold text-cyan-700 tracking-wide">
              POP717 APP SCREEN PREVIEW
            </p>
            <h2 className="text-xl sm:text-2xl font-bold text-navy-900">
              Browse Real POP717 Screens
            </h2>
          </div>

          {/* Interactive Screen Switcher Tabs */}
          <div
            role="tablist"
            aria-label="POP717 app screen switcher"
            className="mb-6 flex flex-wrap items-center justify-center gap-1.5 rounded-xl bg-slate-100 p-1.5"
          >
            {SCREEN_TABS.map((tab) => {
              const active = activeScreen.key === tab.key;
              return (
                <button
                  key={tab.key}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveScreen(tab)}
                  className={`rounded-lg px-4 py-2 text-xs sm:text-sm font-semibold whitespace-nowrap transition-colors ${
                    active
                      ? 'bg-cobalt-600 text-white shadow-sm'
                      : 'text-slate-600 hover:text-navy-900'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          {/* Real Phone Screenshot */}
          <button
            type="button"
            onClick={() =>
              setZoomed({
                src: activeScreen.src,
                alt: activeScreen.alt,
                caption: `POP717 – ${activeScreen.label}`,
              })
            }
            className="group relative max-w-[300px] sm:max-w-[320px] w-full focus:outline-none"
            aria-label={`Zoom ${activeScreen.label}`}
          >
            <img
              src={activeScreen.src}
              alt={activeScreen.alt}
              referrerPolicy="no-referrer"
              className="w-full h-auto rounded-3xl transition-transform duration-200 group-hover:scale-[1.015]"
            />
            <span className="mt-3 inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 group-hover:text-cobalt-600">
              <ZoomIn className="h-3.5 w-3.5" aria-hidden="true" />
              Tap to view full screen
            </span>
          </button>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <SiteLink
              to="/all-apps"
              onNavigate={onNavigate}
              className="inline-flex items-center justify-center rounded-full bg-cobalt-600 px-6 py-2.5 text-sm font-bold text-white shadow-sm hover:bg-blue-700 transition-colors"
            >
              Compare All Screens
            </SiteLink>
          </div>
        </div>
      </section>

      {/* "On this page" Collapsible TOC (matching video) */}
      <div className="mx-auto max-w-5xl px-4 sm:px-6 pb-8">
        <div className="rounded-xl border border-slate-200 bg-white overflow-hidden">
          <button
            type="button"
            onClick={() => setTocOpen((v) => !v)}
            aria-expanded={tocOpen}
            className="flex w-full items-center justify-between px-5 py-3.5 text-left text-sm font-semibold text-navy-900 hover:bg-slate-50 transition-colors"
          >
            <span>On this page</span>
            <ChevronDown
              className={`h-4 w-4 text-slate-500 transition-transform ${tocOpen ? 'rotate-180' : ''}`}
              aria-hidden="true"
            />
          </button>
          {tocOpen && (
            <div className="border-t border-slate-200 px-5 py-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2 text-sm">
              {[
                { label: '01. POP717 in 60 Seconds', href: '#sec-01' },
                { label: '02. Choose Starting Point', href: '#sec-02' },
                { label: '03. Quick Tour of Screens', href: '#sec-03' },
                { label: '04. Words You’ll See', href: '#sec-04' },
                { label: '05. POP717 by the Numbers', href: '#sec-05' },
                { label: '06. Agent Rewards Overview', href: '#sec-06' },
                { label: '07. Five Smart Habits', href: '#sec-07' },
                { label: '08. FAQ & More Pages', href: '#sec-08' },
              ].map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="text-blue-700 hover:underline py-1"
                >
                  {item.label}
                </a>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* MAIN CONTENT SECTIONS */}
      <div className="mx-auto max-w-5xl px-4 sm:px-6 pb-16 space-y-14">
        {/* 01. POP717 in 60 Seconds */}
        <section id="sec-01" className="scroll-mt-24 space-y-4">
          <h2 className="flex items-center gap-3 text-xl sm:text-2xl font-extrabold text-navy-900">
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-blue-100 text-xs font-extrabold text-cobalt-600 tabular-nums">
              01
            </span>
            <span>POP717 in 60 Seconds</span>
          </h2>
          <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-sm">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-gradient-to-r from-navy-900 to-cobalt-600 text-white text-sm">
                  <th className="px-5 py-3.5 font-semibold w-1/3">Question</th>
                  <th className="px-5 py-3.5 font-semibold">Short answer</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 text-sm">
                {[
                  ['What is it?', 'An online gaming app covering slots, live casino, crash, cards, and fishing.'],
                  ['Where to access?', 'Verified POP717 platform URL (pending owner link confirmation) or installed app.'],
                  ['How do I sign in?', 'Registered username + password.'],
                  ['Welcome reward?', 'Signup bonus up to ₹999 shown in reference material; verify live terms in Events.'],
                  ['Languages?', 'English and Hindi (switchable in Mine → Language).'],
                  ['Who can play?', 'Adults 18+ only (subject to applicable local laws).'],
                ].map(([q, a]) => (
                  <tr key={q} className="hover:bg-blue-50/30 transition-colors">
                    <td className="px-5 py-3.5 font-semibold text-navy-900">{q}</td>
                    <td className="px-5 py-3.5 text-slate-600">{a}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* 02. Choose Your Starting Point (2x2 grid matching video) */}
        <section id="sec-02" className="scroll-mt-24 space-y-5">
          <h2 className="flex items-center gap-3 text-xl sm:text-2xl font-extrabold text-navy-900">
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-blue-100 text-xs font-extrabold text-cobalt-600 tabular-nums">
              02
            </span>
            <span>Choose Your Starting Point</span>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[
              {
                title: 'I want slots',
                desc: 'Start with PG Soft, JILI, or Pragmatic Play—the largest studio libraries in the lobby.',
                btn: 'Slots & Games Guide',
                to: '/games',
              },
              {
                title: 'I want live tables',
                desc: 'Explore 138 live-dealer table formats including baccarat, dragon tiger, and streamed rooms.',
                btn: 'Live Casino Guide',
                to: '/live-casino',
              },
              {
                title: 'I want the bonus',
                desc: 'Check where Gift Code lives, how Events History tracks rewards, and how turnover rules work.',
                btn: 'Gift Code & Bonus',
                to: '/gift-code',
              },
              {
                title: 'I want to invite friends',
                desc: 'Open the Agent Rewards Guide for Daily Salary, Weekly & Monthly 3-Deposit, and VIP reward tables.',
                btn: 'Agent Rewards Guide',
                to: '/agent',
              },
            ].map((card) => (
              <div
                key={card.title}
                className="rounded-2xl border border-blue-100 bg-white p-6 shadow-sm flex flex-col justify-between gap-5"
              >
                <div>
                  <h3 className="text-lg font-bold text-navy-900">{card.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{card.desc}</p>
                </div>
                <div>
                  <SiteLink
                    to={card.to}
                    onNavigate={onNavigate}
                    className="inline-flex items-center gap-1.5 rounded-full bg-cobalt-600 px-5 py-2.5 text-sm font-bold text-white transition-colors hover:bg-blue-700"
                  >
                    {card.btn}
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </SiteLink>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 03. A Quick Tour of the POP717 Screens (Real Uploaded Screenshots!) */}
        <section id="sec-03" className="scroll-mt-24 space-y-10">
          <h2 className="flex items-center gap-3 text-xl sm:text-2xl font-extrabold text-navy-900">
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-blue-100 text-xs font-extrabold text-cobalt-600 tabular-nums">
              03
            </span>
            <span>A Quick Tour of the POP717 Screens</span>
          </h2>

          <div className="space-y-8">
            {/* Home */}
            <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
              <div className="md:col-span-7 space-y-3">
                <h3 className="text-xl font-bold text-navy-900">Home</h3>
                <p className="text-sm sm:text-base leading-relaxed text-slate-600">
                  The home screen opens with the <strong>Download our APP</strong> bar and
                  Install button, the Welcome bar with Login, a search box, horizontal
                  provider tabs with game counts (Popular, TADA, WG, CP, REDTIGER), and the
                  Popular shelf featuring titles like Fortune Tiger, Fortune Rabbit, Lucky Cat,
                  Gates of Olympus, Big Bass Splash, and Le Bunny.
                </p>
                <SiteLink
                  to="/app-download"
                  onNavigate={onNavigate}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-cobalt-600 hover:underline"
                >
                  Open App Download Guide
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </SiteLink>
              </div>
              <figure className="md:col-span-5 flex flex-col items-center">
                <button
                  type="button"
                  onClick={() =>
                    setZoomed({
                      src: SITE_ASSETS.screens.home,
                      alt: 'POP717 home screen',
                      caption: 'POP717 home screen',
                    })
                  }
                  className="max-w-[260px] w-full group"
                >
                  <img
                    src={SITE_ASSETS.screens.home}
                    alt="POP717 home screen showing Download APP bar, Login button, provider tabs, and Popular games"
                    referrerPolicy="no-referrer"
                    loading="lazy"
                    className="w-full h-auto rounded-2xl transition-transform group-hover:scale-[1.02]"
                  />
                </button>
                <figcaption className="mt-2 text-xs font-medium text-slate-500">
                  POP717 home screen
                </figcaption>
              </figure>
            </div>

            {/* Side Menu */}
            <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
              <figure className="md:col-span-5 order-2 md:order-1 flex flex-col items-center">
                <button
                  type="button"
                  onClick={() =>
                    setZoomed({
                      src: SITE_ASSETS.screens.menu,
                      alt: 'POP717 side menu',
                      caption: 'POP717 side menu with Gift Code, VIP, and 24 providers',
                    })
                  }
                  className="max-w-[260px] w-full group"
                >
                  <img
                    src={SITE_ASSETS.screens.menu}
                    alt="POP717 side menu with Gift Code, VIP, and all 24 game providers"
                    referrerPolicy="no-referrer"
                    loading="lazy"
                    className="w-full h-auto rounded-2xl transition-transform group-hover:scale-[1.02]"
                  />
                </button>
                <figcaption className="mt-2 text-xs font-medium text-slate-500">
                  POP717 side menu
                </figcaption>
              </figure>
              <div className="md:col-span-7 order-1 md:order-2 space-y-3">
                <h3 className="text-xl font-bold text-navy-900">Side Menu</h3>
                <p className="text-sm sm:text-base leading-relaxed text-slate-600">
                  The menu icon (top right) opens two quick cards—<strong>Gift Code</strong>{' '}
                  and <strong>VIP</strong>—followed by the full list of 24 game providers:
                  Popular, TADA, WG, CP, REDTIGER, 759, AG, YB, MEGAWIN, 3OAKS, FC, RSG, JILI,
                  2J, OP, SPRIBE, INOUT, PG, SLOTMILL, ASKME, CQ9, BTG, PP, JDB, and HACKSAW.
                </p>
                <SiteLink
                  to="/games"
                  onNavigate={onNavigate}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-cobalt-600 hover:underline"
                >
                  Browse Full Studio List
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </SiteLink>
              </div>
            </div>

            {/* Mine / VIP */}
            <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
              <div className="md:col-span-7 space-y-3">
                <h3 className="text-xl font-bold text-navy-900">Mine &amp; VIP</h3>
                <p className="text-sm sm:text-base leading-relaxed text-slate-600">
                  Mine shows your avatar, VIP badge, ID, rupee balance (with refresh icon),
                  Bonus received today, then <strong>Deposit</strong> and{' '}
                  <strong>Withdraw</strong>, the VIP Details card, and the full account menu:
                  Support, Reports, Invite, Redeem Code, <strong>Security Center</strong>, My
                  Orders, and Language (English / Hindi).
                </p>
                <SiteLink
                  to="/deposit-withdrawal"
                  onNavigate={onNavigate}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-cobalt-600 hover:underline"
                >
                  Open Deposit &amp; Withdrawal Guide
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </SiteLink>
              </div>
              <figure className="md:col-span-5 flex flex-col items-center">
                <button
                  type="button"
                  onClick={() =>
                    setZoomed({
                      src: SITE_ASSETS.screens.mine,
                      alt: 'POP717 Mine and VIP page',
                      caption: 'POP717 Mine & VIP page',
                    })
                  }
                  className="max-w-[260px] w-full group"
                >
                  <img
                    src={SITE_ASSETS.screens.mine}
                    alt="POP717 Mine page showing VIP 0, balance, Deposit, Withdraw, Support, Redeem Code, Security Center, My Orders, and Language"
                    referrerPolicy="no-referrer"
                    loading="lazy"
                    className="w-full h-auto rounded-2xl transition-transform group-hover:scale-[1.02]"
                  />
                </button>
                <figcaption className="mt-2 text-xs font-medium text-slate-500">
                  POP717 Mine page
                </figcaption>
              </figure>
            </div>

            {/* Events */}
            <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
              <figure className="md:col-span-5 order-2 md:order-1 flex flex-col items-center">
                <button
                  type="button"
                  onClick={() =>
                    setZoomed({
                      src: SITE_ASSETS.screens.events,
                      alt: 'POP717 Events screen',
                      caption: 'POP717 Events screen',
                    })
                  }
                  className="max-w-[260px] w-full group"
                >
                  <img
                    src={SITE_ASSETS.screens.events}
                    alt="POP717 Events screen showing VIP, History, Pending tabs, View date filter, and Bonus total"
                    referrerPolicy="no-referrer"
                    loading="lazy"
                    className="w-full h-auto rounded-2xl transition-transform group-hover:scale-[1.02]"
                  />
                </button>
                <figcaption className="mt-2 text-xs font-medium text-slate-500">
                  POP717 Events screen
                </figcaption>
              </figure>
              <div className="md:col-span-7 order-1 md:order-2 space-y-3">
                <h3 className="text-xl font-bold text-navy-900">Events</h3>
                <p className="text-sm sm:text-base leading-relaxed text-slate-600">
                  Events is the record of rewards credited to your account: <strong>VIP</strong>,{' '}
                  <strong>History</strong>, and <strong>Pending</strong> tabs, a date filter,
                  and a Bonus total. Whenever a reward appears delayed, check Pending first
                  before raising a support request.
                </p>
                <SiteLink
                  to="/gift-code"
                  onNavigate={onNavigate}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-cobalt-600 hover:underline"
                >
                  Open Gift Code &amp; Events Guide
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </SiteLink>
              </div>
            </div>
          </div>
        </section>

        {/* 04. POP717 Words You'll See */}
        <section id="sec-04" className="scroll-mt-24 space-y-4">
          <h2 className="flex items-center gap-3 text-xl sm:text-2xl font-extrabold text-navy-900">
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-blue-100 text-xs font-extrabold text-cobalt-600 tabular-nums">
              04
            </span>
            <span>POP717 Words You&apos;ll See</span>
          </h2>
          <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-sm">
            <table className="w-full text-left border-collapse text-sm">
              <tbody className="divide-y divide-slate-200">
                {[
                  ['Provider tabs', 'Studio shortcuts (TADA, WG, CP, REDTIGER, etc.) showing live game counts.'],
                  ['Events', 'Your reward record: VIP, History, and Pending tabs with date filtering.'],
                  ['Mine', 'Account page housing Balance, Deposit, Withdraw, VIP badge, and full menu.'],
                  ['Redeem Code', 'Gift code entry box inside Mine (also linked from Gift Code in the side menu).'],
                  ['Invite', 'Center treasure-chest button opening the referral & agent sharing menu.'],
                  ['Reports', 'Summary of deposits, bets, and withdrawals in one chronological list.'],
                  ['My Orders', 'Individual status tracker for every deposit and withdrawal request.'],
                  ['Security Center', 'Where you update your account password and security settings.'],
                  ['Play-Through', 'Turnover requirement indicating how many times a reward must be wagered before withdrawal.'],
                ].map(([term, meaning]) => (
                  <tr key={term} className="hover:bg-blue-50/30 transition-colors">
                    <td className="px-5 py-3.5 font-semibold text-navy-900 whitespace-nowrap w-48">
                      {term}
                    </td>
                    <td className="px-5 py-3.5 text-slate-600">{meaning}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* 05. POP717 by the Numbers + Real Game Artwork Showcase */}
        <section id="sec-05" className="scroll-mt-24 space-y-6">
          <h2 className="flex items-center gap-3 text-xl sm:text-2xl font-extrabold text-navy-900">
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-blue-100 text-xs font-extrabold text-cobalt-600 tabular-nums">
              05
            </span>
            <span>POP717 by the Numbers</span>
          </h2>

          <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-sm">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="bg-gradient-to-r from-navy-900 to-cobalt-600 text-white">
                  <th className="px-5 py-3.5 font-semibold">Studio</th>
                  <th className="px-5 py-3.5 font-semibold text-right sm:text-left">
                    Games on POP717
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {STUDIO_GAME_COUNTS.map((row) => (
                  <tr key={row.studio} className="hover:bg-blue-50/30 transition-colors">
                    <td className="px-5 py-3 font-semibold text-navy-900">{row.studio}</td>
                    <td className="px-5 py-3 text-slate-700 font-mono tabular-nums text-right sm:text-left">
                      {row.count}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <p className="text-sm text-slate-600">
            Together that&apos;s around 2,785 games. The{' '}
            <SiteLink to="/live-casino" onNavigate={onNavigate} className="font-semibold text-blue-700 hover:underline">
              POP717 live casino
            </SiteLink>{' '}
            page covers the 138 live tables, crash games, and fishing in detail.
          </p>

          {/* 4-Card Featured Game Artwork Grid (Real Uploaded Images!) */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 pt-2">
            {SITE_ASSETS.games.map((game) => (
              <figure
                key={game.name}
                className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm"
              >
                <button
                  type="button"
                  onClick={() =>
                    setZoomed({
                      src: game.src,
                      alt: game.alt,
                      caption: `${game.name} – POP717 Game Preview`,
                    })
                  }
                  className="block w-full overflow-hidden"
                >
                  <img
                    src={game.src}
                    alt={game.alt}
                    referrerPolicy="no-referrer"
                    loading="lazy"
                    className="w-full aspect-[3/4] object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </button>
                <figcaption className="px-3 py-2.5 text-center text-sm font-bold text-navy-900">
                  {game.name}
                </figcaption>
              </figure>
            ))}
          </div>
        </section>

        {/* 06. Agent Rewards Program Highlight Poster */}
        <section id="sec-06" className="scroll-mt-24 space-y-5">
          <h2 className="flex items-center gap-3 text-xl sm:text-2xl font-extrabold text-navy-900">
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-blue-100 text-xs font-extrabold text-cobalt-600 tabular-nums">
              06
            </span>
            <span>POP717 Agent Rewards Program</span>
          </h2>
          <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-8 shadow-sm grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-6">
              <button
                type="button"
                onClick={() =>
                  setZoomed({
                    src: SITE_ASSETS.agentPosters.overview,
                    alt: 'POP717 Agent Rewards Program overview poster',
                    caption: 'POP717 Agent Rewards Program Overview (Tap outside to close)',
                  })
                }
                className="group relative block w-full overflow-hidden rounded-xl border border-slate-200"
              >
                <img
                  src={SITE_ASSETS.agentPosters.overview}
                  alt="POP717 Agent Rewards Program overview showing Daily Salary, Weekly and Monthly 3-Deposit rewards, VIP rewards, and Extra 10% Bonus"
                  referrerPolicy="no-referrer"
                  loading="lazy"
                  className="w-full h-auto object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                />
              </button>
            </div>
            <div className="lg:col-span-6 space-y-4">
              <h3 className="text-2xl font-bold text-navy-900">
                Daily Salary, 3-Deposit Tiers &amp; Agent VIP Rewards
              </h3>
              <p className="text-sm sm:text-base leading-relaxed text-slate-600">
                Review all official POP717 agent reward posters in one place—including the
                Daily Salary System, Extra Bonus 10% for 3× direct downline recharge, Weekly
                &amp; Monthly 3-Deposit Rewards, and Agent VIP level tables.
              </p>
              <div className="flex flex-wrap gap-3 pt-2">
                <SiteLink
                  to="/agent"
                  onNavigate={onNavigate}
                  className="inline-flex items-center gap-2 rounded-full bg-cobalt-600 px-6 py-3 text-sm font-bold text-white shadow-sm hover:bg-blue-700 transition-colors"
                >
                  View All Agent Posters &amp; Tables
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </SiteLink>
              </div>
              <p className="text-xs text-slate-500">
                Verify current terms, qualifying targets, and payout rules directly inside the platform before promoting or participating.
              </p>
            </div>
          </div>
        </section>

        {/* 07. Five Habits of Smart POP717 Players */}
        <section id="sec-07" className="scroll-mt-24 space-y-5">
          <h2 className="flex items-center gap-3 text-xl sm:text-2xl font-extrabold text-navy-900">
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-blue-100 text-xs font-extrabold text-cobalt-600 tabular-nums">
              07
            </span>
            <span>Five Habits of Smart POP717 Players</span>
          </h2>
          <ol className="space-y-3">
            {[
              'Write your username down the day you register. It cannot be changed later.',
              'Install the app only from the verified Install bar—never random forwarded APK files.',
              'Read the play-through requirement on every reward in Events before planning a withdrawal.',
              'Check Reports and My Orders weekly so you always know what you have spent.',
              'Set a strict budget and time limit before opening the lobby.',
            ].map((text, idx) => (
              <li
                key={text}
                className="flex items-center gap-4 rounded-xl border border-slate-200 bg-white px-5 py-4 shadow-sm"
              >
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-cobalt-600 text-xs font-bold text-white tabular-nums">
                  {idx + 1}
                </span>
                <p className="text-sm sm:text-base text-slate-700">{text}</p>
              </li>
            ))}
          </ol>
        </section>

        {/* 08. Frequently Asked Questions */}
        <section id="sec-08" className="scroll-mt-24 space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
            <h2 className="flex items-center gap-3 text-xl sm:text-2xl font-extrabold text-navy-900">
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-blue-100 text-xs font-extrabold text-cobalt-600 tabular-nums">
                08
              </span>
              <span>Frequently Asked Questions</span>
            </h2>
            <SiteLink
              to="/faq"
              onNavigate={onNavigate}
              className="text-sm font-semibold text-cobalt-600 hover:underline whitespace-nowrap"
            >
              See all 12 FAQs &rarr;
            </SiteLink>
          </div>
          <FaqAccordion items={homeFaqs} defaultOpenId={homeFaqs[0]?.id} />
        </section>

        {/* 09. Explore More of POP717 (3x3 link grid matching video) */}
        <section className="space-y-5">
          <h2 className="flex items-center gap-3 text-xl sm:text-2xl font-extrabold text-navy-900">
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-blue-100 text-xs font-extrabold text-cobalt-600 tabular-nums">
              09
            </span>
            <span>Explore More of POP717</span>
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {[
              { title: 'POP717 App Download', sub: 'Android, iPhone and APK safety', to: '/app-download' },
              { title: 'POP717 Login', sub: 'Username sign-in, answered', to: '/login' },
              { title: 'POP717 Register', sub: 'Your first 10 minutes', to: '/register' },
              { title: 'POP717 Gift Code', sub: 'Redeem Code, ₹999 & Events', to: '/gift-code' },
              { title: 'POP717 Deposit & Withdrawal', sub: 'Wallet, play-through, My Orders', to: '/deposit-withdrawal' },
              { title: 'POP717 Customer Care', sub: 'Support, Security Center, scams', to: '/customer-care' },
              { title: 'POP717 Agent', sub: 'Daily salary, VIP & commission', to: '/agent' },
              { title: 'POP717 Live Casino', sub: '138 tables, crash & fishing', to: '/live-casino' },
              { title: 'All Apps', sub: 'Browser, shortcut & screen tour', to: '/all-apps' },
            ].map((item) => (
              <SiteLink
                key={item.to}
                to={item.to}
                onNavigate={onNavigate}
                className="group rounded-xl border border-blue-200/80 bg-[#eef5ff] p-5 transition-colors hover:border-cobalt-500 hover:bg-blue-100/70"
              >
                <h3 className="text-base font-bold text-cobalt-600 group-hover:text-navy-900 transition-colors">
                  {item.title}
                </h3>
                <p className="mt-1 text-xs sm:text-sm text-slate-600">{item.sub}</p>
              </SiteLink>
            ))}
          </div>
        </section>

        {/* Bottom CTA Card (matching video bottom banner) */}
        <section className="rounded-3xl border border-blue-200 bg-gradient-to-br from-[#e8f3ff] via-[#f2f8ff] to-[#e0f2fe] px-6 py-10 sm:p-12 text-center shadow-sm space-y-5">
          <div className="mx-auto flex justify-center">
            <Pop717LogoDp size={56} />
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-navy-900">
            Start Exploring POP717
          </h2>
          <p className="mx-auto max-w-xl text-sm sm:text-base text-slate-700 leading-relaxed">
            Register with a username you&apos;ll remember, install the app safely from a
            verified source, and review Events and responsible play rules before you start.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
            <SiteLink
              to="/register"
              onNavigate={onNavigate}
              className="inline-flex items-center justify-center rounded-full bg-gradient-to-r from-amber-400 to-amber-500 px-6 py-3 text-sm font-bold text-navy-950 shadow-sm hover:from-amber-300 hover:to-amber-400 transition-all"
            >
              POP717 Register Guide
            </SiteLink>
            <SiteLink
              to="/app-download"
              onNavigate={onNavigate}
              className="inline-flex items-center justify-center rounded-full border border-blue-300 bg-white px-6 py-3 text-sm font-bold text-navy-900 shadow-sm hover:border-blue-500 transition-colors"
            >
              App Download Info
            </SiteLink>
          </div>
          <p className="text-xs text-slate-600 pt-1">
            18+ only &middot; Real-money games carry financial risk &middot; Play within limits &middot; Help: <strong>Tele-MANAS 14416</strong>
          </p>
        </section>
      </div>

      {zoomed && (
        <PosterModal
          src={zoomed.src}
          alt={zoomed.alt}
          caption={zoomed.caption}
          onClose={() => setZoomed(null)}
        />
      )}
    </div>
  );
}
