import { useState } from 'react';
import { ZoomIn } from 'lucide-react';
import {
  AGENT_DAILY_SALARY_ROWS,
  AGENT_MONTHLY_REWARD_ROWS,
  AGENT_VIP_REWARD_ROWS,
  AGENT_WEEKLY_REWARD_ROWS,
  PAGE_MAP,
  SITE_ASSETS,
  SITE_CONFIG,
  STUDIO_GAME_COUNTS,
} from '../data/siteConfig';
import {
  InfoTable,
  PageHeader,
  PlaceholderNotice,
  RelatedLinks,
  SectionHeading,
} from '../components/UiPrimitives';
import { PosterModal } from '../components/PosterModal';

interface PageProps {
  onNavigate: (path: string) => void;
}

export function GiftCodePage({ onNavigate }: PageProps) {
  const meta = PAGE_MAP.get('/gift-code')!;
  const [zoomed, setZoomed] = useState<{ src: string; alt: string; caption?: string } | null>(null);

  return (
    <div className="bg-[#f4f8ff]">
      <PageHeader
        breadcrumbLabel={meta.navLabel}
        title={meta.pageTitle}
        intro="See exactly where Gift Code and Redeem Code sit inside the POP717 Side Menu and Mine tab, how Events tracks History and Pending rewards, and how to avoid fake code scams."
        metaText="Gift code & bonus guide"
        onNavigate={onNavigate}
      />

      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-12 space-y-12">
        <PlaceholderNotice title="Live Offer & Code Terms Notice">
          <p>{SITE_CONFIG.placeholders.verifiedBonusTerms}</p>
        </PlaceholderNotice>

        <section>
          <SectionHeading
            index="01"
            title="Where to Enter a POP717 Gift Code"
            subtitle="Both paths inside the app lead to the same redemption screen."
          />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm">
            {[
              {
                src: SITE_ASSETS.screens.menu,
                title: 'Path 1: Side Menu → Gift Code',
                alt: 'POP717 side menu highlighting Gift Code card at top',
                note: 'Tap the menu icon at the top right of Home, then select the Gift Code card.',
              },
              {
                src: SITE_ASSETS.screens.events,
                title: 'Path 2: Check Events (History & Pending)',
                alt: 'POP717 Events screen showing VIP, History, and Pending tabs',
                note: 'After redeeming a code or completing a task, check Events → Pending and History.',
              },
            ].map((item) => (
              <figure key={item.title} className="flex flex-col items-center text-center">
                <button
                  type="button"
                  onClick={() => setZoomed({ src: item.src, alt: item.alt, caption: item.title })}
                  className="max-w-[260px] w-full group"
                >
                  <img
                    src={item.src}
                    alt={item.alt}
                    referrerPolicy="no-referrer"
                    className="w-full h-auto rounded-2xl transition-transform group-hover:scale-[1.02]"
                  />
                </button>
                <figcaption className="mt-3 max-w-sm">
                  <p className="text-sm font-bold text-navy-900">{item.title}</p>
                  <p className="mt-1 text-xs text-slate-600">{item.note}</p>
                </figcaption>
              </figure>
            ))}
          </div>
        </section>

        <section>
          <SectionHeading
            index="02"
            title="Red Flags: Fake Gift Code Scams"
            subtitle="Walk away immediately if any channel asks for the following."
          />
          <InfoTable
            caption="Gift code scam warning signs"
            headers={['Warning Sign', 'Why It Is Risky']}
            rows={[
              ['Paid "VIP" gift codes', 'Strangers selling guaranteed high-value codes are commonly running advance-fee scams.'],
              ['Requests for password or OTP', 'Legitimate code redemption never requires sharing your password or SMS code.'],
              ['External claim APK downloads', 'Fake giveaway pages frequently push malicious APKs disguised as claim tools.'],
              ['Urgent deposit demands to unlock codes', 'Always verify promotion rules directly inside the Events tab.'],
            ]}
          />
        </section>

        <RelatedLinks paths={meta.relatedPaths} onNavigate={onNavigate} />
      </div>

      {zoomed && <PosterModal {...zoomed} onClose={() => setZoomed(null)} />}
    </div>
  );
}

export function GamesPage({ onNavigate }: PageProps) {
  const meta = PAGE_MAP.get('/games')!;
  const [zoomed, setZoomed] = useState<{ src: string; alt: string; caption?: string } | null>(null);

  return (
    <div className="bg-[#f4f8ff]">
      <PageHeader
        breadcrumbLabel={meta.navLabel}
        title={meta.pageTitle}
        intro="Explore the 24 game studios displayed inside POP717—around 2,785 games across slots, live tables, crash, card classics, and fishing—alongside featured game artwork."
        metaText="Games & studios breakdown"
        onNavigate={onNavigate}
      />

      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-12 space-y-12">
        <section>
          <SectionHeading
            index="01"
            title="Featured POP717 Game Artwork"
            subtitle="Tap any artwork card to zoom in full size."
          />
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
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
                      caption: `${game.name} – POP717`,
                    })
                  }
                  className="block w-full overflow-hidden"
                >
                  <img
                    src={game.src}
                    alt={game.alt}
                    referrerPolicy="no-referrer"
                    className="w-full aspect-[3/4] object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </button>
                <figcaption className="px-3 py-3 text-center text-sm font-bold text-navy-900">
                  {game.name}
                </figcaption>
              </figure>
            ))}
          </div>
        </section>

        <section>
          <SectionHeading
            index="02"
            title="POP717 Studios & Game Counts"
            subtitle="Studio counts listed in the POP717 reference app materials (live availability may vary)."
          />
          <InfoTable
            caption="POP717 studio game counts"
            headers={['Studio', 'Games Listed']}
            rows={STUDIO_GAME_COUNTS.map((row) => [row.studio, row.count])}
          />
        </section>

        <RelatedLinks paths={meta.relatedPaths} onNavigate={onNavigate} />
      </div>

      {zoomed && <PosterModal {...zoomed} onClose={() => setZoomed(null)} />}
    </div>
  );
}

export function LiveCasinoPage({ onNavigate }: PageProps) {
  const meta = PAGE_MAP.get('/live-casino')!;
  const [zoomed, setZoomed] = useState<{ src: string; alt: string; caption?: string } | null>(null);

  return (
    <div className="bg-[#f4f8ff]">
      <PageHeader
        breadcrumbLabel={meta.navLabel}
        title={meta.pageTitle}
        intro="Guide to POP717's 138 live-dealer tables, crash-style rounds, card games, and fishing titles—including streaming stability, table limits, and pacing tips."
        metaText="Live tables & formats"
        onNavigate={onNavigate}
      />

      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-12 space-y-12">
        <section>
          <SectionHeading
            index="01"
            title="Featured Arcade, Fishing & Classic Previews"
            subtitle="Sample artwork from the POP717 game showcase."
          />
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
            {SITE_ASSETS.games.map((game) => (
              <figure
                key={game.name}
                className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm"
              >
                <button
                  type="button"
                  onClick={() => setZoomed({ src: game.src, alt: game.alt, caption: game.name })}
                  className="block w-full overflow-hidden"
                >
                  <img
                    src={game.src}
                    alt={game.alt}
                    referrerPolicy="no-referrer"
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

        <section>
          <SectionHeading
            index="02"
            title="Key Considerations for Live Tables"
            subtitle="How live-streamed rooms differ from standard software slots."
          />
          <InfoTable
            caption="Live table considerations"
            headers={['Aspect', 'What to Know']}
            rows={[
              ['Real-Time Video', 'Live streams use more mobile data than standard slots. Use stable Wi-Fi or steady 4G/5G.'],
              ['Countdown Timers', 'Rounds move on fixed timers; avoid rushing decisions right before betting closes.'],
              ['Table Limits', 'Each room displays minimum and maximum limits. Check limits before joining.'],
              ['Disconnect Handling', 'If video freezes, refresh the room and check round history before placing another action.'],
            ]}
          />
        </section>

        <RelatedLinks paths={meta.relatedPaths} onNavigate={onNavigate} />
      </div>

      {zoomed && <PosterModal {...zoomed} onClose={() => setZoomed(null)} />}
    </div>
  );
}

export function AgentPage({ onNavigate }: PageProps) {
  const meta = PAGE_MAP.get('/agent')!;
  const [zoomed, setZoomed] = useState<{ src: string; alt: string; caption?: string } | null>(null);

  const posterGallery = [
    {
      title: 'Agent Rewards Program (Complete Overview)',
      src: SITE_ASSETS.agentPosters.overview,
      alt: 'POP717 Agent Rewards Program overview poster',
      note: 'Covers Daily Salary, Weekly & Monthly 3-Deposit, VIP Rewards, Invitation, Partner, Extra 10% Bonus, and Lucky Lottery.',
    },
    {
      title: 'Daily Salary System',
      src: SITE_ASSETS.agentPosters.dailySalary,
      alt: 'POP717 Daily Salary System poster and rules',
      note: 'Tiered daily payouts based on active depositing team members and total deposit targets (min 10% first deposits, 3× turnover).',
    },
    {
      title: 'Extra Bonus 10% Agent',
      src: SITE_ASSETS.agentPosters.extraBonus,
      alt: 'POP717 Extra Bonus 10% Agent poster',
      note: '10% extra bonus calculated per day on total 3× recharge direct downline (1× turnover required).',
    },
    {
      title: 'Agent Weekly 3-Deposit Reward',
      src: SITE_ASSETS.agentPosters.weeklyReward,
      alt: 'POP717 Agent Weekly 3-Deposit Reward poster',
      note: 'Issued every Monday for valid direct 3-deposit members (Monday–Sunday, ₹1,500+ total, 3× turnover).',
    },
    {
      title: 'Agent Monthly 3-Deposit Reward',
      src: SITE_ASSETS.agentPosters.monthlyReward,
      alt: 'POP717 Agent Monthly 3-Deposit Reward poster',
      note: 'Exclusively for Head Agents—calculated 1st–31st and issued on the 1st of each month.',
    },
    {
      title: 'Agent VIP Rewards (Levels 1–11)',
      src: SITE_ASSETS.agentPosters.vipRewards,
      alt: 'POP717 Agent VIP Rewards poster',
      note: 'Rewards calculated on direct members upgrading VIP levels (1× turnover required before withdrawal).',
    },
  ];

  return (
    <div className="bg-[#f4f8ff]">
      <PageHeader
        breadcrumbLabel={meta.navLabel}
        title={meta.pageTitle}
        intro="All 6 POP717 Agent Rewards posters and structured reference tables—covering Daily Salary, Extra Bonus 10%, Weekly & Monthly 3-Deposit Rewards, and Agent VIP Levels 1–11."
        metaText="Agent & referral program"
        onNavigate={onNavigate}
      />

      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-12 space-y-14">
        {/* All 6 Official POP717 Posters */}
        <section>
          <SectionHeading
            index="01"
            title="Official POP717 Agent Posters Gallery"
            subtitle="Tap any poster to zoom in and read full terms and conditions clearly."
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {posterGallery.map((poster) => (
              <figure
                key={poster.title}
                className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm flex flex-col justify-between"
              >
                <button
                  type="button"
                  onClick={() =>
                    setZoomed({
                      src: poster.src,
                      alt: poster.alt,
                      caption: poster.title,
                    })
                  }
                  className="relative block w-full overflow-hidden bg-slate-100"
                >
                  <img
                    src={poster.src}
                    alt={poster.alt}
                    referrerPolicy="no-referrer"
                    loading="lazy"
                    className="w-full h-auto object-contain transition-transform duration-300 group-hover:scale-[1.02]"
                  />
                  <span className="absolute bottom-3 right-3 inline-flex items-center gap-1 rounded-full bg-navy-900/85 px-3 py-1.5 text-xs font-semibold text-white">
                    <ZoomIn className="h-3.5 w-3.5" aria-hidden="true" />
                    Zoom
                  </span>
                </button>
                <figcaption className="p-4 space-y-1">
                  <h3 className="text-sm font-bold text-navy-900">{poster.title}</h3>
                  <p className="text-xs leading-relaxed text-slate-600">{poster.note}</p>
                </figcaption>
              </figure>
            ))}
          </div>
        </section>

        {/* Structured HTML Tables for SEO + Readability */}
        <section>
          <SectionHeading
            index="02"
            title="Daily Salary System Table"
            subtitle="Exact figures from the POP717 Daily Salary System poster. Requires min 10% first-time depositors and 3× team betting turnover."
          />
          <InfoTable
            caption="POP717 Daily Salary System"
            headers={['Team Members (Recharge)', 'Total Deposit Amount', 'Daily Salary']}
            rows={AGENT_DAILY_SALARY_ROWS.map((row) => [row[0], row[1], row[2]])}
          />
        </section>

        <section className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div>
            <SectionHeading
              index="03"
              title="Weekly 3-Deposit Reward"
              subtitle="Direct members (Mon–Sun), issued every Monday."
            />
            <InfoTable
              caption="POP717 Agent Weekly 3-Deposit Reward"
              headers={['3× Recharge Members', 'Reward (Bonus)']}
              rows={AGENT_WEEKLY_REWARD_ROWS.map((row) => [row[0], row[1]])}
            />
          </div>
          <div>
            <SectionHeading
              index="04"
              title="Monthly 3-Deposit Reward"
              subtitle="Head Agents (1st–31st), issued 1st of month."
            />
            <InfoTable
              caption="POP717 Agent Monthly 3-Deposit Reward"
              headers={['3× Recharge Members', 'Reward (Bonus)']}
              rows={AGENT_MONTHLY_REWARD_ROWS.map((row) => [row[0], row[1]])}
            />
          </div>
        </section>

        <section>
          <SectionHeading
            index="05"
            title="Agent VIP Rewards (Levels 1–11)"
            subtitle="Calculated on VIP upgrades of direct members. Requires 1× turnover before withdrawal as stated on the poster."
          />
          <InfoTable
            caption="POP717 Agent VIP Rewards"
            headers={['Level', 'Member Experience', 'Agent Reward']}
            rows={AGENT_VIP_REWARD_ROWS.map((row) => [row[0], row[1], row[2]])}
          />
        </section>

        <PlaceholderNotice title="Terms & Eligibility Reminder">
          <p>
            All figures above are transcribed directly from the POP717 posters supplied for
            this website. Promotions, payout windows, anti-fraud rules, and claim instructions
            are governed by the live platform operator terms. Always promote responsibly to
            18+ adults only—never promise guaranteed income.
          </p>
        </PlaceholderNotice>

        <RelatedLinks paths={meta.relatedPaths} onNavigate={onNavigate} />
      </div>

      {zoomed && <PosterModal {...zoomed} onClose={() => setZoomed(null)} />}
    </div>
  );
}
