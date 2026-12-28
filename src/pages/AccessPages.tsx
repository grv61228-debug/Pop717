import { useState } from 'react';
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

export function AppDownloadPage({ onNavigate }: PageProps) {
  const meta = PAGE_MAP.get('/app-download')!;
  const [zoomed, setZoomed] = useState<{ src: string; alt: string; caption?: string } | null>(null);

  return (
    <div className="bg-[#f4f8ff]">
      <PageHeader
        breadcrumbLabel={meta.navLabel}
        title={meta.pageTitle}
        intro="Safe installation checklist for Android browsers and iPhone Safari shortcuts, featuring the real POP717 Home and Side Menu screens so you know exactly where the Install bar appears."
        metaText="Mobile setup guide"
        onNavigate={onNavigate}
      />

      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-12 space-y-12">
        <PlaceholderNotice title="Verified APK Download URL Not Yet Linked">
          <p>
            No APK file is hosted on{' '}
            <span className="font-mono">{SITE_CONFIG.displayDomain}</span>. Do not trust
            third-party mirrors or forwarded Telegram APKs. Insert your confirmed destination
            below before publishing live install buttons:
          </p>
          <p className="mt-2 font-mono text-xs text-slate-700">
            Download URL: {SITE_CONFIG.placeholders.verifiedDownloadUrl}
            <br />
            Version &amp; Checksum: {SITE_CONFIG.placeholders.verifiedAppVersion}
          </p>
        </PlaceholderNotice>

        {/* Real Screen Walkthrough */}
        <section>
          <SectionHeading
            index="01"
            title="Where the Install Bar Sits in POP717"
            subtitle="Tap either screen to zoom in full size."
          />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm">
            {[
              {
                src: SITE_ASSETS.screens.home,
                label: 'Home Screen – Download our APP Bar',
                alt: 'POP717 home screen showing Download our APP bar and Install button at the top',
                note: 'Look for the top "Download our APP" strip and blue Install button inside the verified POP717 web app.',
              },
              {
                src: SITE_ASSETS.screens.menu,
                label: 'Side Menu – Quick Access',
                alt: 'POP717 side menu showing Gift Code, VIP, and 24 game providers',
                note: 'After installing or creating a shortcut, the top-right menu opens Gift Code, VIP, and all 24 studios.',
              },
            ].map((item) => (
              <figure key={item.label} className="flex flex-col items-center text-center">
                <button
                  type="button"
                  onClick={() => setZoomed({ src: item.src, alt: item.alt, caption: item.label })}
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
                  <p className="text-sm font-bold text-navy-900">{item.label}</p>
                  <p className="mt-1 text-xs text-slate-600">{item.note}</p>
                </figcaption>
              </figure>
            ))}
          </div>
        </section>

        <section>
          <SectionHeading
            index="02"
            title="Android Installation Safety Checklist"
            subtitle="Verify source and device permissions carefully before installing any direct APK."
          />
          <InfoTable
            caption="Android safe install checklist"
            headers={['Step', 'Recommended Action']}
            rows={[
              ['1. Confirm source', 'Only use the verified Install bar directly on the official platform domain—never random chat attachments.'],
              ['2. Check file details', 'Confirm filename, version number, and checksum match operator documentation before opening.'],
              ['3. Review permissions', 'Pause immediately if an installer requests SMS reading, call logs, accessibility control, or device admin rights.'],
              ['4. Re-lock settings', 'After completing any verified install, switch off "Install unknown apps" permission for your browser.'],
            ]}
          />
        </section>

        <section>
          <SectionHeading
            index="03"
            title="iPhone & iPad Browser Shortcut Method"
            subtitle="iOS devices do not sideload standard APK packages. Add POP717 to your Home Screen via Safari."
          />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {[
              { step: '01. Open in Safari', text: 'Navigate directly to the verified POP717 URL in Apple Safari and confirm the HTTPS address bar.' },
              { step: '02. Tap Share', text: 'Select the Share icon in Safari’s toolbar and scroll down to find "Add to Home Screen."' },
              { step: '03. Confirm & Save', text: 'Verify the shortcut label and domain before confirming so the icon launches POP717 cleanly.' },
            ].map((card) => (
              <div key={card.step} className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
                <h3 className="text-base font-bold text-navy-900">{card.step}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{card.text}</p>
              </div>
            ))}
          </div>
        </section>

        <RelatedLinks paths={meta.relatedPaths} onNavigate={onNavigate} />
      </div>

      {zoomed && <PosterModal {...zoomed} onClose={() => setZoomed(null)} />}
    </div>
  );
}

export function LoginPage({ onNavigate }: PageProps) {
  const meta = PAGE_MAP.get('/login')!;
  const [zoomed, setZoomed] = useState<{ src: string; alt: string; caption?: string } | null>(null);

  return (
    <div className="bg-[#f4f8ff]">
      <PageHeader
        breadcrumbLabel={meta.navLabel}
        title={meta.pageTitle}
        intro="Learn where the POP717 Login button sits on the Welcome bar, how username + password sign in works, and how to resolve common access errors."
        metaText="Account access guide"
        onNavigate={onNavigate}
      />

      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-12 space-y-12">
        <PlaceholderNotice title="No Login Form Is Hosted on This Guide">
          <p>
            For your security, <span className="font-mono">{SITE_CONFIG.displayDomain}</span> does
            not ask for your POP717 username, password, or OTPs. Always verify the live platform URL.
          </p>
          <p className="mt-2 font-mono text-xs text-slate-700">
            Login Destination: {SITE_CONFIG.placeholders.verifiedLoginUrl}
          </p>
        </PlaceholderNotice>

        <section className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
          <div className="md:col-span-7 space-y-4">
            <h2 className="text-2xl font-bold text-navy-900">Where Is the POP717 Login Button?</h2>
            <p className="text-sm sm:text-base leading-relaxed text-slate-600">
              On the POP717 Home screen, look immediately below the top Install strip. The blue{' '}
              <strong>Login</strong> button sits on the right side of the <strong>Welcome</strong> bar.
              After signing in, your avatar, ID, VIP level, and rupee balance appear inside the{' '}
              <strong>Mine</strong> tab at the bottom right.
            </p>
            <ul className="space-y-2 text-sm text-slate-700 list-disc pl-5">
              <li>Inspect exact domain spelling before entering credentials.</li>
              <li>Check Caps Lock and trailing spaces from mobile keyboard autofill.</li>
              <li>Use your own personal device—never save logins on shared phones.</li>
            </ul>
          </div>
          <figure className="md:col-span-5 flex flex-col items-center">
            <button
              type="button"
              onClick={() =>
                setZoomed({
                  src: SITE_ASSETS.screens.home,
                  alt: 'POP717 Home screen with Welcome bar and Login button',
                  caption: 'Login button inside the Welcome bar on POP717 Home',
                })
              }
              className="max-w-[240px] w-full"
            >
              <img
                src={SITE_ASSETS.screens.home}
                alt="POP717 Home screen showing Welcome bar and Login button"
                referrerPolicy="no-referrer"
                className="w-full h-auto rounded-2xl"
              />
            </button>
            <figcaption className="mt-2 text-xs text-slate-500">POP717 Welcome bar &amp; Login</figcaption>
          </figure>
        </section>

        <section>
          <SectionHeading
            index="01"
            title="Common Sign-In Issues & Fixes"
            subtitle="Check these steps before contacting support."
          />
          <InfoTable
            caption="Login troubleshooting matrix"
            headers={['Symptom', 'What to Check First']}
            rows={[
              ['Invalid username or password', 'Confirm exact username spelling (case sensitivity and trailing spaces). Use Forgot Password on the verified login screen if locked out.'],
              ['Page fails to load', 'Switch briefly between Wi-Fi and mobile data, clear browser cache, or disable aggressive ad blockers.'],
              ['Session keeps expiring', 'Enable standard cookies for the verified domain and avoid opening duplicate tabs during sign-in.'],
              ['Account locked or restricted', 'Stop repeated login attempts and reach out via Mine → Support without sharing your password.'],
            ]}
          />
        </section>

        <RelatedLinks paths={meta.relatedPaths} onNavigate={onNavigate} />
      </div>

      {zoomed && <PosterModal {...zoomed} onClose={() => setZoomed(null)} />}
    </div>
  );
}

export function RegisterPage({ onNavigate }: PageProps) {
  const meta = PAGE_MAP.get('/register')!;
  return (
    <div className="bg-[#f4f8ff]">
      <PageHeader
        breadcrumbLabel={meta.navLabel}
        title={meta.pageTitle}
        intro="First-time checklist for creating a POP717 account: choosing a permanent username, setting a strong password, checking invite code fields, and reviewing Events."
        metaText="Account setup guide"
        onNavigate={onNavigate}
      />

      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-12 space-y-12">
        <PlaceholderNotice title="Registration Destination Pending Verification">
          <p>
            This informational website does not collect registration forms or store credentials.
            Verify the official destination directly before submitting any sign-up details.
          </p>
          <p className="mt-2 font-mono text-xs text-slate-700">
            Registration Destination: {SITE_CONFIG.placeholders.verifiedRegisterUrl}
          </p>
        </PlaceholderNotice>

        <section>
          <SectionHeading
            index="01"
            title="First-Time Registration Checklist"
            subtitle="Complete these checks before submitting a new account form."
          />
          <InfoTable
            caption="Registration preparation steps"
            headers={['Checkpoint', 'Why It Matters']}
            rows={[
              ['Age eligibility (18+)', 'Online gaming accounts are strictly restricted to adults (18+ or higher where required by local law).'],
              ['Permanent username spelling', 'Usernames cannot be changed after registration. Double-check spelling and save it privately.'],
              ['Strong unique password', 'Never reuse the password from your email, banking app, or social media accounts.'],
              ['Invite / referral code', 'Verify the source of any invite code before entering it. Never pay someone for a code promising guaranteed wins.'],
              ['Check Events afterward', 'Review signup rewards and any attached turnover rules inside the Events tab before depositing.'],
            ]}
          />
        </section>

        <RelatedLinks paths={meta.relatedPaths} onNavigate={onNavigate} />
      </div>
    </div>
  );
}

export function AllAppsPage({ onNavigate }: PageProps) {
  const meta = PAGE_MAP.get('/all-apps')!;
  const [zoomed, setZoomed] = useState<{ src: string; alt: string; caption?: string } | null>(null);

  return (
    <div className="bg-[#f4f8ff]">
      <PageHeader
        breadcrumbLabel={meta.navLabel}
        title={meta.pageTitle}
        intro="Compare browser, Home Screen shortcut, and Android APK access alongside all four real POP717 mobile screens side by side."
        metaText="Directory & screen tour"
        onNavigate={onNavigate}
      />

      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-12 space-y-12">
        <section>
          <SectionHeading
            index="01"
            title="All Four POP717 App Screens Side by Side"
            subtitle="Tap any screenshot to zoom in full detail."
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm">
            {[
              { label: 'Home Lobby', src: SITE_ASSETS.screens.home, alt: 'POP717 Home screen' },
              { label: 'Side Menu (24 Studios)', src: SITE_ASSETS.screens.menu, alt: 'POP717 Side Menu' },
              { label: 'Mine & VIP', src: SITE_ASSETS.screens.mine, alt: 'POP717 Mine & VIP screen' },
              { label: 'Events & History', src: SITE_ASSETS.screens.events, alt: 'POP717 Events screen' },
            ].map((screen) => (
              <figure key={screen.label} className="flex flex-col items-center">
                <button
                  type="button"
                  onClick={() => setZoomed({ src: screen.src, alt: screen.alt, caption: screen.label })}
                  className="w-full max-w-[240px] group"
                >
                  <img
                    src={screen.src}
                    alt={screen.alt}
                    referrerPolicy="no-referrer"
                    className="w-full h-auto rounded-2xl transition-transform group-hover:scale-[1.02]"
                  />
                </button>
                <figcaption className="mt-3 text-sm font-bold text-navy-900">
                  {screen.label}
                </figcaption>
              </figure>
            ))}
          </div>
        </section>

        <section>
          <SectionHeading
            index="02"
            title="Access Formats Compared"
            subtitle="Pick the option that best matches your phone and safety preference."
          />
          <InfoTable
            caption="Comparison of access methods"
            headers={['Access Method', 'Device Support', 'Update Behavior', 'Safety Considerations']}
            rows={[
              ['Mobile Browser', 'Android & iOS', 'Instant server updates', 'Lowest install risk; always verify HTTPS and exact domain name.'],
              ['Home Screen Shortcut', 'Safari (iOS) / Chrome (Android)', 'Always opens live web view', 'App-like launch icon without sideloading executable files.'],
              ['Direct Android APK', 'Android only', 'Manual or prompt updates', 'Use only verified sources; review requested permissions carefully.'],
            ]}
          />
        </section>

        <RelatedLinks paths={meta.relatedPaths} onNavigate={onNavigate} />
      </div>

      {zoomed && <PosterModal {...zoomed} onClose={() => setZoomed(null)} />}
    </div>
  );
}
