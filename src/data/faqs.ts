export interface FaqItem {
  id: string;
  category: 'General' | 'App & Install' | 'Account & Login' | 'Gift Codes' | 'Wallet & Safety';
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'what-is-pop717',
    category: 'General',
    question: 'What is POP717?',
    answer:
      'POP717 (often searched as Pop 717) is an online gaming app referenced for slots, live dealer tables, crash titles, card games, and fishing formats across 24 game studios shown in the app menu—including Pragmatic Play, PG Soft, JILI, AG, 2J, JDB, CQ9, TADA, and Hacksaw. It supports English and Hindi language switching inside Mine.',
  },
  {
    id: 'is-pop717-free',
    category: 'General',
    question: 'Is POP717 free to register?',
    answer:
      'Registration on the platform is free for eligible adults (18 years or older, or the higher legal age in your jurisdiction). Always check local laws and read terms before registering or depositing any money.',
  },
  {
    id: 'what-need-login',
    category: 'Account & Login',
    question: 'What do I need for the POP717 login?',
    answer:
      'Your registered username and password. Because usernames are typically locked after sign-up and cannot be edited later, write down the exact spelling safely when creating your account.',
  },
  {
    id: 'how-to-install-app',
    category: 'App & Install',
    question: 'How do I get the POP717 app on Android or iPhone?',
    answer:
      'On Android, use only the verified Install bar published on the official destination confirmed by the site owner—never forwarded APKs from unknown chat groups. On iPhone or iPad, open the verified website in Safari, tap Share, and select Add to Home Screen.',
  },
  {
    id: 'where-gift-code',
    category: 'Gift Codes',
    question: 'Where do I enter a POP717 gift code?',
    answer:
      'Inside the POP717 interface, Gift Code sits at the top of the Side Menu and Redeem Code sits inside the Mine tab. Both point to the redemption screen. Check Events History and Pending afterward to verify rewards.',
  },
  {
    id: 'use-hindi',
    category: 'General',
    question: 'Can I use POP717 in Hindi?',
    answer:
      'Yes. Inside the Mine screen, the Language row at the bottom of the menu toggles the app interface between English and Hindi.',
  },
  {
    id: 'how-contact-support',
    category: 'Wallet & Safety',
    question: 'How do I contact POP717 support safely?',
    answer:
      'Open Mine → Support inside the verified app while logged in. Never trust random social media comments or DMs offering instant withdrawal fixes, and never share your password, OTP, or remote screen access.',
  },
  {
    id: 'gift-code-turnover',
    category: 'Gift Codes',
    question: 'Why might promotional bonuses affect withdrawals?',
    answer:
      'Bonus and agent rewards often carry play-through (turnover) conditions before becoming withdrawable—for example, 1× or 3× turnover as noted on individual POP717 reward posters. Always check Events and the exact promotion rules first.',
  },
  {
    id: 'agent-program',
    category: 'General',
    question: 'How does the POP717 Agent Rewards Program work?',
    answer:
      'The POP717 Agent posters outline Daily Salary tiers, Weekly & Monthly 3-Deposit Rewards, Agent VIP upgrade rewards, and an Extra 10% Bonus based on direct downline deposits and turnover targets. Visit the Agent Rewards page to see all 6 posters and full tables.',
  },
  {
    id: 'pending-transaction',
    category: 'Wallet & Safety',
    question: 'What should I do if a deposit or withdrawal shows as pending?',
    answer:
      'Check My Orders inside the Mine menu first and save the transaction reference ID and timestamp. Do not submit duplicate transfers while the original order is still processing, and escalate only through a verified support option.',
  },
  {
    id: 'login-not-working',
    category: 'Account & Login',
    question: 'What should I check if POP717 login fails?',
    answer:
      'Verify the exact domain name in your browser address bar, check Caps Lock and trailing spaces added by keyboard autofill, clear browser cache if needed, or try switching between Wi-Fi and mobile data.',
  },
  {
    id: 'need-help-gaming',
    category: 'Wallet & Safety',
    question: 'Where can someone seek help if gaming feels hard to control?',
    answer:
      'Take an immediate break, pause deposits, and reach out to a trusted person or public helpline. In India, the Government of India operates Tele-MANAS at 14416 (verify local access for your region).',
  },
];

export const HOME_FAQ_IDS = [
  'what-is-pop717',
  'is-pop717-free',
  'what-need-login',
  'how-to-install-app',
  'where-gift-code',
  'use-hindi',
  'how-contact-support',
];
