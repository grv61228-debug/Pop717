import { useState } from 'react';
import type { FormEvent } from 'react';
import { CheckCircle2, ShieldAlert } from 'lucide-react';
import { PAGE_MAP, SITE_ASSETS, SITE_CONFIG } from '../data/siteConfig';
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

export function CustomerCarePage({ onNavigate }: PageProps) {
  const meta = PAGE_MAP.get('/customer-care')!;
  const [zoomed, setZoomed] = useState<{ src: string; alt: string; caption?: string } | null>(null);

  return (
    <div className="bg-[#f4f8ff]">
      <PageHeader
        breadcrumbLabel={meta.navLabel}
        title={meta.pageTitle}
        intro="Locate Support and Security Center inside POP717 Mine, prepare a complete ticket without exposing passwords, and learn how to spot impersonation scams."
        metaText="Support & security guide"
        onNavigate={onNavigate}
      />

      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-12 space-y-12">
        <PlaceholderNotice title="Official Support Channels Pending Confirmation">
          <p>
            Insert verified support contacts below before directing users externally:
          </p>
          <ul className="mt-2 space-y-1 font-mono text-xs text-slate-700">
            <li>Email: {SITE_CONFIG.placeholders.verifiedSupportEmail}</li>
            <li>Telegram: {SITE_CONFIG.placeholders.verifiedSupportTelegram}</li>
            <li>Hours: {SITE_CONFIG.placeholders.verifiedSupportHours}</li>
          </ul>
        </PlaceholderNotice>

        <section className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
          <div className="md:col-span-7 space-y-4">
            <h2 className="text-2xl font-bold text-navy-900">
              Where to Find Support &amp; Security Center
            </h2>
            <p className="text-sm sm:text-base leading-relaxed text-slate-600">
              Open the <strong>Mine</strong> tab at the bottom right of POP717. You will see{' '}
              <strong>Support</strong> right under the VIP card, followed by Reports, Invite,
              Redeem Code, <strong>Security Center</strong> (for password changes), My Orders,
              and Language (English / Hindi).
            </p>
            <div className="flex items-start gap-3 rounded-xl border border-blue-100 bg-blue-50/50 p-4 text-sm text-slate-700">
              <ShieldAlert className="h-5 w-5 text-cobalt-600 shrink-0 mt-0.5" aria-hidden="true" />
              <p>
                Scammers often comment on videos offering instant withdrawal recovery. Never
                share your password, OTP, UPI PIN, or remote screen access with anyone.
              </p>
            </div>
          </div>
          <figure className="md:col-span-5 flex flex-col items-center">
            <button
              type="button"
              onClick={() =>
                setZoomed({
                  src: SITE_ASSETS.screens.mine,
                  alt: 'POP717 Mine menu showing Support and Security Center',
                  caption: 'Mine menu: Support & Security Center',
                })
              }
              className="max-w-[240px] w-full"
            >
              <img
                src={SITE_ASSETS.screens.mine}
                alt="POP717 Mine screen showing Support, Reports, Invite, Redeem Code, Security Center, My Orders, and Language"
                referrerPolicy="no-referrer"
                className="w-full h-auto rounded-2xl"
              />
            </button>
            <figcaption className="mt-2 text-xs text-slate-500">POP717 Mine menu</figcaption>
          </figure>
        </section>

        <section>
          <SectionHeading
            index="01"
            title="What to Include in a Support Request"
            subtitle="Share context—never sensitive credentials."
          />
          <InfoTable
            caption="Support ticket preparation checklist"
            headers={['Include', 'Do NOT Share']}
            rows={[
              ['Registered username / ID', 'Account password or login PIN'],
              ['Date, time, and time zone of the issue', 'One-time verification codes (OTP)'],
              ['Order or transaction reference number', 'Banking passwords or UPI PINs'],
              ['Screenshot of My Orders status', 'Remote-access codes (screen-sharing apps)'],
            ]}
          />
        </section>

        <RelatedLinks paths={meta.relatedPaths} onNavigate={onNavigate} />
      </div>

      {zoomed && <PosterModal {...zoomed} onClose={() => setZoomed(null)} />}
    </div>
  );
}

export function DepositWithdrawalPage({ onNavigate }: PageProps) {
  const meta = PAGE_MAP.get('/deposit-withdrawal')!;
  const [zoomed, setZoomed] = useState<{ src: string; alt: string; caption?: string } | null>(null);

  return (
    <div className="bg-[#f4f8ff]">
      <PageHeader
        breadcrumbLabel={meta.navLabel}
        title={meta.pageTitle}
        intro="See where Deposit, Withdraw, Reports, and My Orders sit in POP717 Mine, review play-through checks before withdrawing, and keep clean payment records."
        metaText="Wallet & transaction guide"
        onNavigate={onNavigate}
      />

      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-12 space-y-12">
        <PlaceholderNotice title="No Payment Processing on This Website">
          <p>
            <span className="font-mono">{SITE_CONFIG.displayDomain}</span> does not collect
            deposits or process withdrawals. Always verify live payment methods, minimums,
            and processing times directly inside the POP717 wallet screen.
          </p>
        </PlaceholderNotice>

        <section className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
          <figure className="md:col-span-5 flex flex-col items-center">
            <button
              type="button"
              onClick={() =>
                setZoomed({
                  src: SITE_ASSETS.screens.mine,
                  alt: 'POP717 Mine wallet screen showing Balance, Deposit, Withdraw, and My Orders',
                  caption: 'POP717 Mine: Balance, Deposit, Withdraw & My Orders',
                })
              }
              className="max-w-[240px] w-full"
            >
              <img
                src={SITE_ASSETS.screens.mine}
                alt="POP717 Mine wallet screen showing rupee balance, Deposit and Withdraw buttons, and My Orders"
                referrerPolicy="no-referrer"
                className="w-full h-auto rounded-2xl"
              />
            </button>
            <figcaption className="mt-2 text-xs text-slate-500">POP717 Wallet &amp; Mine</figcaption>
          </figure>
          <div className="md:col-span-7 space-y-4">
            <h2 className="text-2xl font-bold text-navy-900">
              Wallet Controls Inside Mine
            </h2>
            <p className="text-sm sm:text-base leading-relaxed text-slate-600">
              Your rupee balance and today&apos;s bonus appear at the top of <strong>Mine</strong>,
              directly above the <strong>Deposit</strong> and <strong>Withdraw</strong> buttons.
              Use <strong>Reports</strong> to review combined activity and{' '}
              <strong>My Orders</strong> to track individual deposit and withdrawal statuses.
            </p>
            <InfoTable
              caption="Pre-transaction checks"
              headers={['Check', 'Detail']}
              rows={[
                ['Turnover / Play-Through', 'Verify active bonus turnover rules in Events before requesting a withdrawal.'],
                ['Exact Payment Details', 'Never reuse old bank/wallet details from prior sessions—check the active order screen.'],
                ['Single Pending Order', 'Avoid submitting duplicate transfers while one order is still processing.'],
              ]}
            />
          </div>
        </section>

        {/* Note on uploaded sample poster showing POPZAR Pakistan */}
        <section className="rounded-2xl border border-amber-200 bg-amber-50/60 p-6 sm:p-8 space-y-4">
          <div className="space-y-1">
            <h2 className="text-lg font-bold text-navy-900">
              Supplied Regional Deposit Poster (Sample Reference)
            </h2>
            <p className="text-sm text-slate-700 leading-relaxed">
              Note for site owner: the uploaded graphic below displays <strong>POPZAR</strong>{' '}
              (Pakistan JS Bank / JazzCash / Easypaisa). Swap this image with an official
              POP717 India deposit guide graphic once ready so branding stays consistent.
            </p>
          </div>
          <button
            type="button"
            onClick={() =>
              setZoomed({
                src: SITE_ASSETS.depositReference,
                alt: 'Uploaded sample deposit guide poster referencing POPZAR, JS Bank, JazzCash, and Easypaisa',
                caption: 'Owner Reference Graphic (replace with POP717 India deposit banner)',
              })
            }
            className="block max-w-xl overflow-hidden rounded-xl border border-amber-200 bg-white"
          >
            <img
              src={SITE_ASSETS.depositReference}
              alt="Sample deposit guide poster uploaded by owner"
              referrerPolicy="no-referrer"
              loading="lazy"
              className="w-full h-auto object-contain"
            />
          </button>
        </section>

        <RelatedLinks paths={meta.relatedPaths} onNavigate={onNavigate} />
      </div>

      {zoomed && <PosterModal {...zoomed} onClose={() => setZoomed(null)} />}
    </div>
  );
}

export function ContactPage({ onNavigate }: PageProps) {
  const meta = PAGE_MAP.get('/contact')!;
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState('Editorial correction');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [draftReady, setDraftReady] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      setError('Please complete your name, email address, and message.');
      setDraftReady(false);
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address format.');
      setDraftReady(false);
      return;
    }
    setError('');
    setDraftReady(true);
  };

  return (
    <div className="bg-[#f4f8ff]">
      <PageHeader
        breadcrumbLabel={meta.navLabel}
        title={meta.pageTitle}
        intro="Use this page for editorial feedback, corrections, or general inquiries about pop717game.cv. For account or wallet issues, check Customer Care."
        metaText="Editorial contact"
        onNavigate={onNavigate}
      />

      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-12 space-y-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5 space-y-5">
            <PlaceholderNotice title="Contact Channels (Owner to Configure)">
              <ul className="mt-1 space-y-1.5 font-mono text-xs text-slate-700">
                <li>Email: {SITE_CONFIG.placeholders.verifiedSupportEmail}</li>
                <li>Telegram: {SITE_CONFIG.placeholders.verifiedSupportTelegram}</li>
                <li>Hours: {SITE_CONFIG.placeholders.verifiedSupportHours}</li>
              </ul>
            </PlaceholderNotice>

            <div className="rounded-xl border border-slate-200 bg-white p-6 space-y-3 shadow-sm">
              <h2 className="text-lg font-bold text-navy-900">Scope of This Contact Page</h2>
              <p className="text-sm leading-relaxed text-slate-600">
                Messages drafted here are intended for website content updates, broken-link
                reports, privacy requests, or legal notices regarding{' '}
                <span className="font-mono">{SITE_CONFIG.displayDomain}</span>. Do not include
                passwords, OTPs, or payment screenshots.
              </p>
            </div>
          </div>

          <div className="lg:col-span-7 rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm">
            <h2 className="text-xl font-bold text-navy-900">Prepare an Inquiry</h2>
            <p className="mt-1.5 text-sm text-slate-600">
              Validates your note locally until a verified backend email endpoint is connected.
            </p>

            {draftReady ? (
              <div className="mt-6 rounded-xl border border-blue-200 bg-blue-50/70 p-6 space-y-3">
                <div className="flex items-center gap-2 text-navy-900 font-semibold">
                  <CheckCircle2 className="h-5 w-5 text-cobalt-600 shrink-0" aria-hidden="true" />
                  <span>Inquiry validated locally (not transmitted)</span>
                </div>
                <div className="rounded-lg border border-slate-200 bg-white p-4 text-xs font-mono text-slate-700 space-y-1">
                  <div>From: {name} ({email})</div>
                  <div>Topic: {topic}</div>
                  <div>Message: {message}</div>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setDraftReady(false);
                    setName('');
                    setEmail('');
                    setMessage('');
                  }}
                  className="inline-flex items-center justify-center rounded-lg bg-cobalt-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700 transition-colors"
                >
                  Clear &amp; start another note
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-6 space-y-4" noValidate>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="contact-name" className="block text-sm font-medium text-navy-900 mb-1.5">
                      Your Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Full name"
                      className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-navy-900 focus:border-cobalt-600 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label htmlFor="contact-email" className="block text-sm font-medium text-navy-900 mb-1.5">
                      Email Address
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-navy-900 focus:border-cobalt-600 focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="contact-topic" className="block text-sm font-medium text-navy-900 mb-1.5">
                    Inquiry Topic
                  </label>
                  <select
                    id="contact-topic"
                    value={topic}
                    onChange={(e) => setTopic(e.target.value)}
                    className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-navy-900 focus:border-cobalt-600 focus:outline-none"
                  >
                    <option>Editorial correction</option>
                    <option>Broken link report</option>
                    <option>Privacy / policy question</option>
                    <option>General feedback</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="contact-message" className="block text-sm font-medium text-navy-900 mb-1.5">
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Describe your feedback or correction (do not include passwords or OTPs)..."
                    className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-navy-900 focus:border-cobalt-600 focus:outline-none"
                  />
                </div>

                {error && (
                  <p role="alert" className="text-sm font-medium text-red-700">
                    {error}
                  </p>
                )}

                <button
                  type="submit"
                  className="inline-flex items-center justify-center rounded-lg bg-cobalt-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-700 transition-colors"
                >
                  Validate Inquiry Note
                </button>
              </form>
            )}
          </div>
        </div>

        <RelatedLinks paths={meta.relatedPaths} onNavigate={onNavigate} />
      </div>
    </div>
  );
}
