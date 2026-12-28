export const SITE_ASSETS = {
  logoDp: '/assets/aistudio/20261228_122803_47bed763.jpg',
  screens: {
    home: '/assets/aistudio/pop-home_9b35b437.webp',
    menu: '/assets/aistudio/pop-menu_b6a82e56.webp',
    mine: '/assets/aistudio/pop-vip_b6aac72b.webp',
    events: '/assets/aistudio/pop-events_e8df49c4.webp',
  },
  games: [
    {
      name: 'C-88 Diamond',
      src: '/assets/aistudio/pop-game-c-88-diamond_103ff584.webp',
      alt: 'C-88 Diamond slot game artwork on POP717',
    },
    {
      name: 'Wild Koi',
      src: '/assets/aistudio/pop-game-wild-koi_cc71bd42.webp',
      alt: 'Wild Koi fishing game artwork on POP717',
    },
    {
      name: 'King-777',
      src: '/assets/aistudio/pop-game-king-777_e5639655.webp',
      alt: 'King-777 classic reel game artwork on POP717',
    },
    {
      name: 'Gold Panda',
      src: '/assets/aistudio/pop-game-gold-panda_c4169c1b.webp',
      alt: 'Gold Panda slot game artwork on POP717',
    },
  ],
  agentPosters: {
    overview: '/assets/aistudio/20261228_115341_c4034d31.jpg',
    dailySalary: '/assets/aistudio/20261228_115336_2c2245d6.jpg',
    extraBonus: '/assets/aistudio/20261228_115324_25c3b7aa.jpg',
    weeklyReward: '/assets/aistudio/20261228_115339_72871bf1.jpg',
    monthlyReward: '/assets/aistudio/20261228_115342_2d7f3843.jpg',
    vipRewards: '/assets/aistudio/20261228_115337_acb44a71.jpg',
  },
  depositReference: '/assets/aistudio/20261228_115358_c3376860.jpg',
} as const;

export const STUDIO_GAME_COUNTS = [
  { studio: 'Pragmatic Play', count: '683' },
  { studio: 'PG Soft', count: '303' },
  { studio: 'JILI', count: '302' },
  { studio: 'AG', count: '194' },
  { studio: '2J', count: '146' },
  { studio: 'JDB', count: '144' },
  { studio: 'CQ9', count: '129' },
  { studio: 'TADA', count: '126' },
  { studio: 'Hacksaw', count: '123' },
  { studio: 'Others (15 studios)', count: '~635' },
] as const;

export const AGENT_DAILY_SALARY_ROWS = [
  ['5', '2,000', '₹350'],
  ['10', '5,000', '₹850'],
  ['25', '10,000', '₹1,750'],
  ['50', '30,000', '₹3,500'],
  ['80', '60,000', '₹7,000'],
  ['100', '80,000', '₹10,000'],
  ['150', '150,000', '₹15,000'],
  ['200', '200,000', '₹20,000'],
  ['350', '350,000', '₹35,000'],
  ['500', '500,000', '₹60,000'],
] as const;

export const AGENT_WEEKLY_REWARD_ROWS = [
  ['5', '₹250'],
  ['10', '₹500'],
  ['30', '₹1,500'],
  ['50', '₹2,500'],
  ['100', '₹5,000'],
  ['300', '₹15,000'],
  ['500', '₹25,000'],
  ['2,000', '₹100,000'],
  ['5,000', '₹250,000'],
  ['10,000', '₹500,000'],
  ['20,000', '₹1,000,000'],
] as const;

export const AGENT_MONTHLY_REWARD_ROWS = [
  ['10', '₹500'],
  ['30', '₹1,500'],
  ['50', '₹2,500'],
  ['100', '₹5,000'],
  ['300', '₹15,000'],
  ['500', '₹25,000'],
  ['2,000', '₹100,000'],
  ['5,000', '₹250,000'],
  ['10,000', '₹500,000'],
  ['20,000', '₹1,000,000'],
] as const;

export const AGENT_VIP_REWARD_ROWS = [
  ['1', '17,000', '₹50'],
  ['2', '47,000', '₹200'],
  ['3', '87,000', '₹600'],
  ['4', '370,000', '₹2,000'],
  ['5', '1,270,000', '₹7,000'],
  ['6', '3,700,000', '₹20,000'],
  ['7', '6,700,000', '₹35,000'],
  ['8', '67,000,000', '₹100,000'],
  ['9', '170,000,000', '₹200,000'],
  ['10', '370,000,000', '₹410,000'],
  ['11', '1,700,000,000', '₹1,500,000'],
] as const;

export const SITE_CONFIG = {
  brandName: 'POP717',
  domain: 'https://pop717game.cv',
  displayDomain: 'pop717game.cv',
  lastUpdated: 'December 2026',
  lastUpdatedISO: '2026-12-27',
  placeholders: {
    verifiedPlatformUrl: '[Verified POP717 Platform URL — owner to insert]',
    verifiedLoginUrl: '[Verified POP717 Login URL — owner to insert]',
    verifiedRegisterUrl: '[Verified POP717 Registration URL — owner to insert]',
    verifiedDownloadUrl: '[Verified POP717 App Download Link — owner to insert]',
    verifiedSupportEmail: '[Verified Support Email — owner to insert]',
    verifiedSupportTelegram: '[Verified Support Telegram Handle — owner to insert]',
    verifiedSupportHours: '[Verified Support Hours — owner to insert]',
    verifiedOperatorName: '[Legal Operator Name — owner to insert]',
    verifiedJurisdiction: '[Applicable Jurisdiction — owner to insert]',
    verifiedAppVersion: '[Verified App Version & Checksum — owner to insert]',
    verifiedBonusTerms: 'Signup bonus up to ₹999 shown in reference materials — confirm live terms inside Events.',
    verifiedPaymentLimits: '[Confirm live deposit/withdrawal limits inside wallet screen]',
  },
} as const;

export type PageCategory =
  | 'Core Hub'
  | 'Account & Access'
  | 'Games & Programs'
  | 'Payments & Support'
  | 'Resources'
  | 'Legal & Policies';

export interface PageMeta {
  id: string;
  path: string;
  navLabel: string;
  pageTitle: string;
  seoTitle: string;
  metaDescription: string;
  category: PageCategory;
  shortSummary: string;
  schemaType:
    | 'WebPage'
    | 'AboutPage'
    | 'ContactPage'
    | 'FAQPage'
    | 'CollectionPage';
  changeFreq: 'weekly' | 'monthly' | 'yearly';
  priority: string;
  relatedPaths: string[];
}

export const SITE_PAGES: PageMeta[] = [
  {
    id: 'home',
    path: '/',
    navLabel: 'Home',
    pageTitle: 'POP717 (Pop 717): App Download, Login, Gift Code & Games 2026',
    seoTitle: 'POP717 (Pop 717) App Download, Login, Gift Code & Games 2026',
    metaDescription:
      'POP717 (Pop 717) India guide: App Download, Login, Register, Gift Code, 2,785 games across 24 studios, 138 live tables, Agent Rewards & fast troubleshooting.',
    category: 'Core Hub',
    shortSummary:
      'Complete POP717 hub covering app screens, 2,785 games across 24 studios, login steps, gift code guide, and agent rewards.',
    schemaType: 'WebPage',
    changeFreq: 'weekly',
    priority: '1.0',
    relatedPaths: ['/app-download', '/login', '/register', '/games', '/agent', '/customer-care'],
  },
  {
    id: 'app-download',
    path: '/app-download',
    navLabel: 'App Download',
    pageTitle: 'POP717 App Download – Android APK & iPhone Setup',
    seoTitle: 'POP717 App Download – Safe Android & iOS Install Guide',
    metaDescription:
      'Learn how to install POP717 on Android from the Install bar or add POP717 to your iPhone Home Screen in Safari, plus safety and fix tips.',
    category: 'Account & Access',
    shortSummary:
      'Android APK and iPhone Safari shortcut setup guide featuring real POP717 Home and Side Menu screens.',
    schemaType: 'WebPage',
    changeFreq: 'weekly',
    priority: '0.9',
    relatedPaths: ['/login', '/register', '/all-apps', '/customer-care', '/blog/safe-mobile-app-install-guide'],
  },
  {
    id: 'login',
    path: '/login',
    navLabel: 'Login',
    pageTitle: 'POP717 Login – Username Sign In & Access Help',
    seoTitle: 'POP717 Login – Sign-In Guide, Steps & Access Fixes',
    metaDescription:
      'Find where the POP717 login button sits, how username and password sign in works, how to check the domain safely, and fixes for locked accounts.',
    category: 'Account & Access',
    shortSummary:
      'Step-by-step login walkthrough using the Welcome bar, plus URL checks and troubleshooting fixes.',
    schemaType: 'WebPage',
    changeFreq: 'weekly',
    priority: '0.9',
    relatedPaths: ['/register', '/app-download', '/customer-care', '/blog/account-security-checklist'],
  },
  {
    id: 'register',
    path: '/register',
    navLabel: 'Register',
    pageTitle: 'POP717 Register – Create Account & First 10 Minutes',
    seoTitle: 'POP717 Register – Account Setup Steps & Checklist',
    metaDescription:
      'Follow the POP717 registration checklist: pick your permanent username, set a strong password, check invite codes, and review Events safely.',
    category: 'Account & Access',
    shortSummary:
      'First-time account guide covering username rules, password hygiene, invite codes, and age eligibility (18+).',
    schemaType: 'WebPage',
    changeFreq: 'weekly',
    priority: '0.9',
    relatedPaths: ['/login', '/app-download', '/gift-code', '/responsible-gaming'],
  },
  {
    id: 'gift-code',
    path: '/gift-code',
    navLabel: 'Gift Code',
    pageTitle: 'POP717 Gift Code – Redeem Code, Events & Bonus Guide',
    seoTitle: 'POP717 Gift Code – Redeem Guide, Bonus ₹999 & Events',
    metaDescription:
      'See where to redeem a POP717 gift code in the side menu or Mine tab, check Events History & Pending tabs, and avoid fake gift code scams.',
    category: 'Games & Programs',
    shortSummary:
      'Redeem Code menu walkthrough with real POP717 Events and Side Menu screenshots plus scam checks.',
    schemaType: 'WebPage',
    changeFreq: 'weekly',
    priority: '0.8',
    relatedPaths: ['/register', '/deposit-withdrawal', '/agent', '/faq'],
  },
  {
    id: 'all-apps',
    path: '/all-apps',
    navLabel: 'All Apps',
    pageTitle: 'POP717 All Apps – Screens & Access Comparison',
    seoTitle: 'POP717 All Apps – Interface Tour & Access Options',
    metaDescription:
      'Compare POP717 browser, Home Screen shortcut, and Android app options side by side with real Home, Side Menu, Mine VIP, and Events screenshots.',
    category: 'Games & Programs',
    shortSummary:
      'Full comparison of access options and POP717 mobile screens side by side.',
    schemaType: 'CollectionPage',
    changeFreq: 'monthly',
    priority: '0.8',
    relatedPaths: ['/app-download', '/games', '/live-casino', '/blog/how-to-verify-pop717-links'],
  },
  {
    id: 'games',
    path: '/games',
    navLabel: 'Games',
    pageTitle: 'POP717 Games – Studios, Slots, Fishing & Crash Formats',
    seoTitle: 'POP717 Games – 2,785 Games & 24 Studios Breakdown',
    metaDescription:
      'Browse the POP717 game studio breakdown across Pragmatic Play, PG Soft, JILI, AG, 2J, JDB, CQ9, TADA, Hacksaw, plus popular game artwork previews.',
    category: 'Games & Programs',
    shortSummary:
      'Studio game counts table and featured game artwork (C-88 Diamond, Wild Koi, King-777, Gold Panda).',
    schemaType: 'CollectionPage',
    changeFreq: 'weekly',
    priority: '0.8',
    relatedPaths: ['/live-casino', '/all-apps', '/responsible-gaming', '/faq'],
  },
  {
    id: 'live-casino',
    path: '/live-casino',
    navLabel: 'Live Casino',
    pageTitle: 'POP717 Live Casino – Tables, Crash & Fishing Guide',
    seoTitle: 'POP717 Live Casino – 138 Tables, Crash & Fishing Info',
    metaDescription:
      'Explore POP717 live dealer table formats, connection requirements, table limit checks, crash and fishing formats, and responsible session tips.',
    category: 'Games & Programs',
    shortSummary:
      'Guide to live dealer tables, stream quality, limits, and popular arcade/fishing titles.',
    schemaType: 'WebPage',
    changeFreq: 'monthly',
    priority: '0.8',
    relatedPaths: ['/games', '/deposit-withdrawal', '/responsible-gaming', '/customer-care'],
  },
  {
    id: 'agent',
    path: '/agent',
    navLabel: 'Agent Info',
    pageTitle: 'POP717 Agent Rewards Program & Commission Tables',
    seoTitle: 'POP717 Agent – Daily Salary, VIP & 3-Deposit Rewards',
    metaDescription:
      'Review the complete POP717 Agent Rewards Program including Daily Salary, Weekly & Monthly 3-Deposit Rewards, Agent VIP Rewards, and Extra 10% Bonus.',
    category: 'Games & Programs',
    shortSummary:
      'Full Agent Rewards overview with all 6 POP717 reward posters and structured payout tables.',
    schemaType: 'WebPage',
    changeFreq: 'monthly',
    priority: '0.8',
    relatedPaths: ['/register', '/gift-code', '/terms-and-conditions', '/customer-care'],
  },
  {
    id: 'customer-care',
    path: '/customer-care',
    navLabel: 'Customer Care',
    pageTitle: 'POP717 Customer Care – Support, Security & Scam Help',
    seoTitle: 'POP717 Customer Care – Support, Security Center & Safety',
    metaDescription:
      'Locate Support inside POP717 Mine, review Security Center password tips, prepare complete order tickets, and learn how to spot impersonation scams.',
    category: 'Payments & Support',
    shortSummary:
      'Real Mine menu walkthrough for Support & Security Center plus scam warning checklist.',
    schemaType: 'WebPage',
    changeFreq: 'monthly',
    priority: '0.8',
    relatedPaths: ['/contact', '/login', '/deposit-withdrawal', '/blog/account-security-checklist'],
  },
  {
    id: 'deposit-withdrawal',
    path: '/deposit-withdrawal',
    navLabel: 'Withdrawal',
    pageTitle: 'POP717 Deposit & Withdrawal – Wallet & My Orders Guide',
    seoTitle: 'POP717 Deposit & Withdrawal – Wallet, Orders & Rules',
    metaDescription:
      'Check where Deposit, Withdraw, Reports, and My Orders live in POP717 Mine, review turnover conditions, and keep complete payment reference IDs.',
    category: 'Payments & Support',
    shortSummary:
      'Wallet navigation guide featuring the POP717 Mine screenshot, turnover checks, and order tracking tips.',
    schemaType: 'WebPage',
    changeFreq: 'monthly',
    priority: '0.8',
    relatedPaths: ['/customer-care', '/gift-code', '/responsible-gaming', '/blog/wallet-review-before-transacting'],
  },
  {
    id: 'about',
    path: '/about',
    navLabel: 'About',
    pageTitle: 'About POP717 Information Hub',
    seoTitle: 'About POP717 – Site Purpose & Editorial Standards',
    metaDescription:
      'Learn about pop717game.cv, our POP717 app guide structure, how visual screenshots and agent tables are organized, and our safety standards.',
    category: 'Resources',
    shortSummary:
      'Overview of pop717game.cv featuring the POP717 emblem, mission, and editorial transparency standards.',
    schemaType: 'AboutPage',
    changeFreq: 'monthly',
    priority: '0.6',
    relatedPaths: ['/contact', '/disclaimer', '/privacy-policy', '/terms-and-conditions'],
  },
  {
    id: 'responsible-gaming',
    path: '/responsible-gaming',
    navLabel: 'Responsible Gaming',
    pageTitle: 'Responsible Gaming & Player Safety',
    seoTitle: 'Responsible Gaming – Limits, Signs & Help | POP717',
    metaDescription:
      'Read practical guidance on setting time and spending limits, recognizing warning signs of unhealthy play, and accessing free public support helplines.',
    category: 'Legal & Policies',
    shortSummary:
      'Age restrictions (18+), practical budget habits, warning sign checklist, and Tele-MANAS 14416 helpline note.',
    schemaType: 'WebPage',
    changeFreq: 'monthly',
    priority: '0.7',
    relatedPaths: ['/games', '/deposit-withdrawal', '/disclaimer', '/terms-and-conditions'],
  },
  {
    id: 'privacy-policy',
    path: '/privacy-policy',
    navLabel: 'Privacy Policy',
    pageTitle: 'Privacy Policy',
    seoTitle: 'Privacy Policy – Data Handling Notice | POP717',
    metaDescription:
      'Review how pop717game.cv handles informational browsing data, cookies, external links, contact inquiries, and privacy inquiries.',
    category: 'Legal & Policies',
    shortSummary:
      'Plain-language privacy notice outlining data handling, third-party links, cookies, and contact placeholders.',
    schemaType: 'WebPage',
    changeFreq: 'yearly',
    priority: '0.5',
    relatedPaths: ['/terms-and-conditions', '/disclaimer', '/contact', '/about'],
  },
  {
    id: 'contact',
    path: '/contact',
    navLabel: 'Contact Us',
    pageTitle: 'Contact POP717 Hub',
    seoTitle: 'Contact Us – Informational & Editorial Inquiries | POP717',
    metaDescription:
      'Reach out regarding website corrections, outdated details, or editorial inquiries for pop717game.cv using verified placeholder channels.',
    category: 'Payments & Support',
    shortSummary:
      'Verified contact channel placeholders, inquiry checklist, and local validation form.',
    schemaType: 'ContactPage',
    changeFreq: 'monthly',
    priority: '0.7',
    relatedPaths: ['/customer-care', '/about', '/privacy-policy', '/disclaimer'],
  },
  {
    id: 'disclaimer',
    path: '/disclaimer',
    navLabel: 'Disclaimer',
    pageTitle: 'Disclaimer',
    seoTitle: 'Disclaimer – Informational Scope & Limits | POP717',
    metaDescription:
      'Understand the informational purpose of pop717game.cv, limits on third-party operational claims, financial risk notices, and accuracy standards.',
    category: 'Legal & Policies',
    shortSummary:
      'Clear statement on informational scope, financial risk notices, and third-party terms.',
    schemaType: 'WebPage',
    changeFreq: 'yearly',
    priority: '0.5',
    relatedPaths: ['/terms-and-conditions', '/privacy-policy', '/responsible-gaming', '/about'],
  },
  {
    id: 'terms-and-conditions',
    path: '/terms-and-conditions',
    navLabel: 'Terms & Conditions',
    pageTitle: 'Terms and Conditions',
    seoTitle: 'Terms and Conditions – Website Usage Rules | POP717',
    metaDescription:
      'Read the terms governing use of pop717game.cv, including intellectual property, age eligibility, external links, and liability limitations.',
    category: 'Legal & Policies',
    shortSummary:
      'Standard informational website usage terms, acceptable use guidelines, and operator confirmation placeholders.',
    schemaType: 'WebPage',
    changeFreq: 'yearly',
    priority: '0.5',
    relatedPaths: ['/privacy-policy', '/disclaimer', '/responsible-gaming', '/contact'],
  },
  {
    id: 'blog',
    path: '/blog',
    navLabel: 'Blog',
    pageTitle: 'POP717 Guides & Blog Articles',
    seoTitle: 'POP717 Blog – Safety Guides, App Tips & Walkthroughs',
    metaDescription:
      'Browse original POP717 guides covering link verification, account security checklists, mobile install safety, and wallet transaction reviews.',
    category: 'Resources',
    shortSummary:
      'Editorial library of practical guides designed to help visitors navigate safely and responsibly.',
    schemaType: 'CollectionPage',
    changeFreq: 'weekly',
    priority: '0.8',
    relatedPaths: [
      '/blog/how-to-verify-pop717-links',
      '/blog/account-security-checklist',
      '/blog/safe-mobile-app-install-guide',
      '/blog/wallet-review-before-transacting',
    ],
  },
  {
    id: 'faq',
    path: '/faq',
    navLabel: 'FAQ',
    pageTitle: 'POP717 Frequently Asked Questions',
    seoTitle: 'POP717 FAQ – Common Questions About App & Access',
    metaDescription:
      'Get clear answers to frequently asked questions about POP717 app installation, login steps, gift codes, wallet checks, support, and safety.',
    category: 'Resources',
    shortSummary:
      'Searchable and categorized Q&A covering setup, account access, codes, transactions, support, and responsible play.',
    schemaType: 'FAQPage',
    changeFreq: 'weekly',
    priority: '0.8',
    relatedPaths: ['/login', '/register', '/app-download', '/customer-care'],
  },
  {
    id: 'sitemap',
    path: '/sitemap',
    navLabel: 'HTML Sitemap',
    pageTitle: 'POP717 HTML Sitemap',
    seoTitle: 'HTML Sitemap – Complete Page Index | POP717',
    metaDescription:
      'Browse every indexed informational page, blog guide, policy document, and resource published on pop717game.cv from one organized directory.',
    category: 'Resources',
    shortSummary:
      'Complete crawlable index of all 20 core pages and published blog articles organized by category.',
    schemaType: 'CollectionPage',
    changeFreq: 'monthly',
    priority: '0.5',
    relatedPaths: ['/', '/about', '/blog', '/faq'],
  },
];

export const PAGE_MAP = new Map<string, PageMeta>(
  SITE_PAGES.map((page) => [page.path, page]),
);

export const PRIMARY_NAV_LINKS = [
  { label: 'App Download', path: '/app-download' },
  { label: 'Login', path: '/login' },
  { label: 'Gift Code', path: '/gift-code' },
  { label: 'Agent', path: '/agent' },
  { label: 'Games', path: '/games' },
] as const;

export const FOOTER_GROUPS: Array<{ title: string; links: Array<{ label: string; path: string }> }> = [
  {
    title: 'Access & Setup',
    links: [
      { label: 'POP717 Home', path: '/' },
      { label: 'App Download', path: '/app-download' },
      { label: 'Login Guide', path: '/login' },
      { label: 'Register Guide', path: '/register' },
      { label: 'All Apps', path: '/all-apps' },
    ],
  },
  {
    title: 'Platform Guide',
    links: [
      { label: 'Games Information', path: '/games' },
      { label: 'Live Casino', path: '/live-casino' },
      { label: 'Gift Code Guide', path: '/gift-code' },
      { label: 'Agent Rewards', path: '/agent' },
      { label: 'Deposit & Withdrawal', path: '/deposit-withdrawal' },
    ],
  },
  {
    title: 'Help & Resources',
    links: [
      { label: 'Customer Care', path: '/customer-care' },
      { label: 'FAQ', path: '/faq' },
      { label: 'Blog Guides', path: '/blog' },
      { label: 'About POP717', path: '/about' },
      { label: 'Contact Us', path: '/contact' },
    ],
  },
  {
    title: 'Policies & Index',
    links: [
      { label: 'Responsible Gaming', path: '/responsible-gaming' },
      { label: 'Privacy Policy', path: '/privacy-policy' },
      { label: 'Terms & Conditions', path: '/terms-and-conditions' },
      { label: 'Disclaimer', path: '/disclaimer' },
      { label: 'HTML Sitemap', path: '/sitemap' },
    ],
  },
];
