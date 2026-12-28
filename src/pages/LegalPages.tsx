import { PAGE_MAP, SITE_ASSETS, SITE_CONFIG } from '../data/siteConfig';
import {
  InfoTable,
  PageHeader,
  PlaceholderNotice,
  RelatedLinks,
  SectionHeading,
} from '../components/UiPrimitives';

interface PageProps {
  onNavigate: (path: string) => void;
}

export function AboutPage({ onNavigate }: PageProps) {
  const meta = PAGE_MAP.get('/about')!;
  return (
    <div className="bg-[#f4f8ff]">
      <PageHeader
        breadcrumbLabel={meta.navLabel}
        title={meta.pageTitle}
        intro="Understand the editorial purpose behind pop717game.cv, how our POP717 app guides, screenshots, and agent reward tables are organized."
        metaText="About this hub"
        onNavigate={onNavigate}
      />

      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-12 space-y-12">
        <section className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm flex flex-col sm:flex-row items-center gap-8">
          <img
            src={SITE_ASSETS.logoDp}
            alt="POP717 logo emblem"
            referrerPolicy="no-referrer"
            className="h-28 w-28 sm:h-32 sm:w-32 rounded-2xl object-cover border-2 border-amber-400/70 shadow-md shrink-0"
          />
          <div className="space-y-3 text-base leading-relaxed text-slate-700">
            <h2 className="text-2xl font-bold text-navy-900">Our Editorial Mission</h2>
            <p>
              <span className="font-mono text-navy-900">{SITE_CONFIG.displayDomain}</span> brings
              together POP717 app download steps, login troubleshooting, registration guidance,
              gift code locations, studio breakdowns, all 6 agent reward posters, wallet checks,
              and responsible gaming advice in one fast, mobile-friendly hub.
            </p>
            <p className="text-sm text-slate-600">
              We do not host games, process payments, accept user passwords, or guarantee search
              engine rankings or financial earnings.
            </p>
          </div>
        </section>

        <section>
          <SectionHeading
            index="01"
            title="Accuracy & Verification Standards"
            subtitle="How we maintain clear, useful content across pop717game.cv."
          />
          <InfoTable
            caption="Editorial standards summary"
            headers={['Principle', 'How We Apply It']}
            rows={[
              ['Real app visuals', 'Uses the supplied POP717 DP emblem, mobile app screenshots, game artwork, and agent reward posters.'],
              ['Transparent placeholders', 'Unconfirmed external URLs, support contacts, and legal entity details remain openly marked for owner update.'],
              ['Independent safety focus', 'Every major guide highlights link verification, password safety, and responsible gaming limits (18+).'],
            ]}
          />
        </section>

        <PlaceholderNotice title="Publisher Entity Details Pending">
          <p className="font-mono text-xs text-slate-700">
            Operator / Publisher: {SITE_CONFIG.placeholders.verifiedOperatorName}
            <br />
            Jurisdiction: {SITE_CONFIG.placeholders.verifiedJurisdiction}
          </p>
        </PlaceholderNotice>

        <RelatedLinks paths={meta.relatedPaths} onNavigate={onNavigate} />
      </div>
    </div>
  );
}

export function ResponsibleGamingPage({ onNavigate }: PageProps) {
  const meta = PAGE_MAP.get('/responsible-gaming')!;
  return (
    <div className="bg-[#f4f8ff]">
      <PageHeader
        breadcrumbLabel={meta.navLabel}
        title={meta.pageTitle}
        intro="Online gaming carries financial risk and is strictly intended for adults (18+). Use these practical boundaries, warning signs, and public support notes to keep play controlled."
        metaText="Player safety · 18+"
        onNavigate={onNavigate}
      />

      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-12 space-y-12">
        <section>
          <SectionHeading
            index="01"
            title="Practical Limits to Set Before Playing"
            subtitle="Decide boundaries before opening any gaming lobby."
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {[
              { title: 'Fixed Budget Cap', text: 'Only use spare discretionary money. Never borrow funds, use bill money, or tap emergency savings.' },
              { title: 'Strict Time Timer', text: 'Set a phone alarm before starting so sessions end on schedule rather than running open-ended.' },
              { title: 'Never Chase Losses', text: 'Accept losses as the cost of entertainment. Increasing stakes to recover prior rounds raises risk rapidly.' },
              { title: 'Take Regular Breaks', text: 'Step away completely during emotional stress, fatigue, or frustration.' },
              { title: 'Review Spending History', text: 'Check Reports and My Orders weekly to see total time and money spent objectively.' },
              { title: 'Adults Only (18+)', text: 'Keep devices locked and never allow minors to access gaming apps or payment accounts.' },
            ].map((item) => (
              <div key={item.title} className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
                <h3 className="text-base font-bold text-navy-900">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{item.text}</p>
              </div>
            ))}
          </div>
        </section>

        <section>
          <SectionHeading
            index="02"
            title="Warning Signs It Is Time to Stop"
            subtitle="Pause immediately and speak with someone you trust if you notice any of these patterns."
          />
          <ul className="space-y-3 max-w-3xl text-sm sm:text-base text-slate-700 list-disc pl-5">
            <li>Spending more money or time than originally planned on repeated occasions.</li>
            <li>Feeling restless, irritable, or anxious when trying to cut back or take a break.</li>
            <li>Hiding gaming activity or financial losses from family or friends.</li>
            <li>Returning quickly after losses in hopes of winning money back.</li>
            <li>Neglecting work, study, sleep, or household responsibilities due to gaming sessions.</li>
          </ul>
        </section>

        <section className="rounded-xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm space-y-3">
          <h2 className="text-xl font-bold text-navy-900">Public Support &amp; Helpline Note</h2>
          <p className="text-sm sm:text-base leading-relaxed text-slate-600 max-w-3xl">
            If you or someone close to you is experiencing distress linked to gambling or
            compulsive habits, free confidential help is available through public health
            services. In India, the Government of India operates the public Tele-MANAS
            mental health helpline at <strong className="text-navy-900 tabular-nums">14416</strong>{' '}
            (verify current local access numbers and hours for your region).
          </p>
        </section>

        <RelatedLinks paths={meta.relatedPaths} onNavigate={onNavigate} />
      </div>
    </div>
  );
}

export function PrivacyPolicyPage({ onNavigate }: PageProps) {
  const meta = PAGE_MAP.get('/privacy-policy')!;
  return (
    <div className="bg-[#f4f8ff]">
      <PageHeader
        breadcrumbLabel={meta.navLabel}
        title={meta.pageTitle}
        intro={`Plain-language privacy notice describing how ${SITE_CONFIG.displayDomain} handles browsing, local validation, cookies, and external links.`}
        metaText="Legal & privacy"
        onNavigate={onNavigate}
      />

      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-12 space-y-10 text-base leading-relaxed text-slate-700">
        <section className="space-y-3">
          <h2 className="text-2xl font-bold text-navy-900">1. Scope of Information Handled</h2>
          <p>
            This website is designed as an informational resource. It does not operate user
            accounts, accept deposits, store POP717 login credentials, or transmit contact
            form drafts to a server without owner configuration. Standard web servers may
            record basic technical request logs for reliability and security purposes.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-2xl font-bold text-navy-900">2. Cookies &amp; Analytics</h2>
          <p>
            Essential browser storage may be used only for basic interface state. If analytics
            or advertising cookies are enabled later, this Privacy Policy must be updated with
            accurate vendor details and consent controls before activation.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-2xl font-bold text-navy-900">3. External Links</h2>
          <p>
            Any verified third-party links added later are governed by the privacy policies of
            those external domains. Review each external site&apos;s privacy notice before sharing
            personal information.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-2xl font-bold text-navy-900">4. Privacy Contact</h2>
          <PlaceholderNotice title="Owner Privacy Contact Pending">
            <p className="font-mono text-xs text-slate-700">
              Data Controller / Operator: {SITE_CONFIG.placeholders.verifiedOperatorName}
              <br />
              Privacy Email: {SITE_CONFIG.placeholders.verifiedSupportEmail}
              <br />
              Jurisdiction: {SITE_CONFIG.placeholders.verifiedJurisdiction}
            </p>
          </PlaceholderNotice>
        </section>

        <RelatedLinks paths={meta.relatedPaths} onNavigate={onNavigate} />
      </div>
    </div>
  );
}

export function DisclaimerPage({ onNavigate }: PageProps) {
  const meta = PAGE_MAP.get('/disclaimer')!;
  return (
    <div className="bg-[#f4f8ff]">
      <PageHeader
        breadcrumbLabel={meta.navLabel}
        title={meta.pageTitle}
        intro={`Important limitations regarding the informational content published on ${SITE_CONFIG.displayDomain}.`}
        metaText="Legal disclaimer"
        onNavigate={onNavigate}
      />

      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-12 space-y-10 text-base leading-relaxed text-slate-700">
        <section className="space-y-3">
          <h2 className="text-2xl font-bold text-navy-900">1. Informational Purpose Only</h2>
          <p>
            All guides, tables, posters, and blog articles on{' '}
            <span className="font-mono text-navy-900">{SITE_CONFIG.displayDomain}</span> are
            provided strictly for general informational purposes. Nothing on this site
            constitutes legal, financial, tax, or professional advice.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-2xl font-bold text-navy-900">2. Third-Party Platform Terms</h2>
          <p>
            Promotional posters, reward tables, studio counts, and app screenshots reflect the
            reference materials supplied by the site owner. Live bonuses, game availability,
            and withdrawal terms may change at any time under the operator&apos;s own terms.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-2xl font-bold text-navy-900">3. Financial Risk &amp; Age Notice</h2>
          <p>
            Online real-money gaming involves significant risk of financial loss and is
            prohibited for individuals under 18 years of age (or the applicable legal age in
            your jurisdiction).
          </p>
        </section>

        <RelatedLinks paths={meta.relatedPaths} onNavigate={onNavigate} />
      </div>
    </div>
  );
}

export function TermsPage({ onNavigate }: PageProps) {
  const meta = PAGE_MAP.get('/terms-and-conditions')!;
  return (
    <div className="bg-[#f4f8ff]">
      <PageHeader
        breadcrumbLabel={meta.navLabel}
        title={meta.pageTitle}
        intro={`Terms governing your use of the informational pages and resources published on ${SITE_CONFIG.displayDomain}.`}
        metaText="Website terms"
        onNavigate={onNavigate}
      />

      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-12 space-y-10 text-base leading-relaxed text-slate-700">
        <section className="space-y-3">
          <h2 className="text-2xl font-bold text-navy-900">1. Acceptance of Terms</h2>
          <p>
            By accessing or reading content on{' '}
            <span className="font-mono text-navy-900">{SITE_CONFIG.displayDomain}</span>, you
            agree to comply with these terms and all applicable laws in your jurisdiction.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-2xl font-bold text-navy-900">2. Age Eligibility</h2>
          <p>
            Content discussing online gaming is intended solely for adults aged 18 or older
            (or the higher minimum age mandated where you live).
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-2xl font-bold text-navy-900">3. Limitation of Liability</h2>
          <p>
            To the fullest extent permitted by law, the publishers of this informational
            website shall not be liable for losses, account disputes, or damages arising from
            your interactions with third-party websites, downloads, or payment services.
          </p>
        </section>

        <PlaceholderNotice title="Governing Entity & Jurisdiction Placeholder">
          <p className="font-mono text-xs text-slate-700">
            Entity: {SITE_CONFIG.placeholders.verifiedOperatorName}
            <br />
            Governing Law: {SITE_CONFIG.placeholders.verifiedJurisdiction}
          </p>
        </PlaceholderNotice>

        <RelatedLinks paths={meta.relatedPaths} onNavigate={onNavigate} />
      </div>
    </div>
  );
}
