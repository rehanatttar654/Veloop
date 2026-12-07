// Structured mock data mirroring future REST API responses
// Note: All statistics, user IDs, and winner records are fictional demo data for frontend development.

export const PRIZE_TYPES = {
  PHYSICAL: 'PHYSICAL',
  GIFT_CARD: 'GIFT_CARD',
  DIGITAL: 'DIGITAL',
};

export const GIVEAWAY_STATUS = {
  ACTIVE: 'ACTIVE',
  ENDED: 'ENDED',
  UPCOMING: 'UPCOMING',
};

export const CLAIM_STATUS = {
  NOT_SUBMITTED: 'NOT_SUBMITTED',
  SUBMITTED: 'SUBMITTED',
  PROCESSING: 'PROCESSING',
  COMPLETED: 'COMPLETED',
  EXPIRED: 'EXPIRED',
};

// Reusable claim form configuration driven by prizeType (No hardcoded if prize === "Amazon")
export const CLAIM_FORM_CONFIG = {
  [PRIZE_TYPES.PHYSICAL]: {
    modalTitle: 'Claim Your Physical Prize',
    subtitle: 'Provide accurate delivery details so our fulfillment team can ship your reward safely.',
    fields: [
      { name: 'fullName', label: 'Full Name', type: 'text', placeholder: 'Enter your full name', required: true, col: 12 },
      { name: 'phone', label: 'Phone Number', type: 'tel', placeholder: '+91 98765 43210', required: true, col: 12 },
      { name: 'address', label: 'Complete Street Address', type: 'textarea', placeholder: 'House/Flat No., Building, Street, Landmark', required: true, col: 12 },
      { name: 'city', label: 'City', type: 'text', placeholder: 'City', required: true, col: 4 },
      { name: 'state', label: 'State', type: 'text', placeholder: 'State', required: true, col: 4 },
      { name: 'pinCode', label: 'PIN Code', type: 'text', placeholder: '6-digit PIN', required: true, col: 4 },
    ],
  },
  [PRIZE_TYPES.GIFT_CARD]: {
    modalTitle: 'Claim Gift Card',
    subtitle: 'Enter the email address where you would like to receive your digital voucher code.',
    fields: [
      { name: 'email', label: 'Email Address', type: 'email', placeholder: 'you@example.com', required: true, col: 12 },
    ],
  },
  [PRIZE_TYPES.DIGITAL]: {
    modalTitle: 'Claim Digital Reward',
    subtitle: 'Enter your verified email address to receive your instant digital voucher.',
    fields: [
      { name: 'email', label: 'Email Address', type: 'email', placeholder: 'you@example.com', required: true, col: 12 },
    ],
  },
};

// Dynamic helper so countdown always runs live during testing
const daysFromNow = (days, extraHours = 0, extraMinutes = 0) =>
  new Date(
    Date.now() +
      days * 24 * 60 * 60 * 1000 +
      extraHours * 60 * 60 * 1000 +
      extraMinutes * 60 * 1000
  ).toISOString();

export const INITIAL_USER = {
  userId: 'VE10025',
  maskedId: 'VE****25',
  displayName: 'Rehan A.',
  isLoggedIn: true,
  entries: 24,
  balances: {
    VEs: 350,
    SVEs: 620,
    Tokens: 2500,
  },
};

export const GIVEAWAY_STATS = [
  { id: 'stat-giveaways', label: 'Total Giveaways', value: '24', highlight: 'Active', accent: 'purple', icon: 'gift' },
  { id: 'stat-participants', label: 'Total Participants', value: '8.5K+', highlight: 'Users', accent: 'blue', icon: 'users' },
  { id: 'stat-prizes', label: 'Prizes Won', value: '1.2K+', highlight: 'Rewards', accent: 'emerald', icon: 'trophy' },
];

export const CURRENT_GIVEAWAY = {
  id: 'GW-2026-11',
  title: 'November Rewards Festival',
  subtitle: 'Complete eligible activities, verify your balance, and join exclusive VELOOP Rewards giveaways.',
  status: GIVEAWAY_STATUS.ACTIVE,
  startDate: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
  endDate: daysFromNow(12, 8, 45),
  nextGiveawayStartDate: daysFromNow(3, 0, 0),
  totalParticipants: 8540,
  participationRuleSummary: 'One participation per user per giveaway event (Demo rule — configurable by VELOOP policy).',
  prizes: [
    {
      id: 'PRIZE-001',
      slug: 'iphone-15-pro',
      position: '1st Prize',
      badgeTone: 'gold',
      name: 'iPhone 15 Pro',
      shortDescription: 'Latest iPhone 15 Pro 128GB Titanium',
      fullDescription:
        'Experience flagship titanium craftsmanship, the A17 Pro chip, and a pro-grade camera system. Delivered directly to the verified winner after giveaway completion.',
      prizeValue: '₹1,34,900 (Approx. Retail Value)',
      image: '/assets/iphone-15-pro.png',
      fallbackEmoji: '📱',
      participants: 2340,
      remainingDaysText: '12d : 08h : 45m',
      endDate: daysFromNow(12, 8, 45),
      winnerCount: 1,
      prizeType: PRIZE_TYPES.PHYSICAL,
      claimType: PRIZE_TYPES.PHYSICAL,
      entryFee: 250,
      entryCurrency: 'VEs',
      deliveryInfo: 'Insured doorstep courier delivery within 7–14 business days after address verification.',
      featured: true,
    },
    {
      id: 'PRIZE-002',
      slug: 'apple-watch',
      position: '2nd Prize',
      badgeTone: 'blue',
      name: 'Apple Watch Series 9',
      shortDescription: 'GPS 45mm Aluminum Case with Sport Band',
      fullDescription:
        'Stay connected and active with the S9 SiP chip, Double Tap gesture, and brighter Always-On Retina display. Three lucky participants will win.',
      prizeValue: '₹41,900 (Approx. Retail Value)',
      image: '/assets/apple-watch.png',
      fallbackEmoji: '⌚',
      participants: 1820,
      remainingDaysText: '9d : 06h : 30m',
      endDate: daysFromNow(9, 6, 30),
      winnerCount: 3,
      prizeType: PRIZE_TYPES.PHYSICAL,
      claimType: PRIZE_TYPES.PHYSICAL,
      entryFee: 200,
      entryCurrency: 'VEs',
      deliveryInfo: 'Delivered to verified shipping address within 7–10 business days of claim approval.',
      featured: true,
    },
    {
      id: 'PRIZE-003',
      slug: 'airpods',
      position: '3rd Prize',
      badgeTone: 'emerald',
      name: 'AirPods Pro 2',
      shortDescription: 'Active Noise Cancellation & MagSafe Case',
      fullDescription:
        'Immersive spatial audio with adaptive Active Noise Cancellation powered by the H2 chip. Five winners will be selected after the giveaway concludes.',
      prizeValue: '₹24,900 (Approx. Retail Value)',
      image: '/assets/airpods-pro.png',
      fallbackEmoji: '🎧',
      participants: 3120,
      remainingDaysText: '7d : 08h : 20m',
      endDate: daysFromNow(7, 8, 20),
      winnerCount: 5,
      prizeType: PRIZE_TYPES.PHYSICAL,
      claimType: PRIZE_TYPES.PHYSICAL,
      entryFee: 500,
      entryCurrency: 'SVEs',
      deliveryInfo: 'Shipped securely to verified address within 7–10 business days.',
      featured: true,
    },
    {
      id: 'PRIZE-004',
      slug: 'amazon-2000',
      position: 'Lucky Draw',
      badgeTone: 'amber',
      name: '₹2,000 Amazon Gift Card',
      shortDescription: 'Instant Digital Amazon Pay Voucher',
      fullDescription:
        'Shop millions of products across Amazon India. Delivered electronically to your verified email address with zero shipping wait.',
      prizeValue: '₹2,000 Voucher Value',
      image: '/assets/amazon-2000.png',
      fallbackEmoji: '🎁',
      participants: 1350,
      remainingDaysText: '5d : 02h : 15m',
      endDate: daysFromNow(5, 2, 15),
      winnerCount: 10,
      prizeType: PRIZE_TYPES.GIFT_CARD,
      claimType: PRIZE_TYPES.GIFT_CARD,
      entryFee: 500,
      entryCurrency: 'VEs',
      deliveryInfo: 'Digital voucher code emailed within 24–48 hours after winner email confirmation.',
      featured: true,
    },
    {
      id: 'PRIZE-005',
      slug: 'amazon-500',
      position: 'Bonus Draw',
      badgeTone: 'purple',
      name: '₹500 Amazon Gift Card',
      shortDescription: 'Digital Amazon Pay E-Gift Voucher',
      fullDescription:
        'Great odds with 20 winners selected! Redeem directly into your Amazon Pay balance upon receiving your verified email voucher.',
      prizeValue: '₹500 Voucher Value',
      image: '/assets/amazon-500.png',
      fallbackEmoji: '💳',
      participants: 980,
      remainingDaysText: '6d : 14h : 00m',
      endDate: daysFromNow(6, 14, 0),
      winnerCount: 20,
      prizeType: PRIZE_TYPES.GIFT_CARD,
      claimType: PRIZE_TYPES.GIFT_CARD,
      entryFee: 300,
      entryCurrency: 'VEs',
      deliveryInfo: 'Sent directly to your confirmed email address within 24–48 hours.',
      featured: false,
    },
    {
      id: 'PRIZE-006',
      slug: 'amazon-20',
      position: 'Token Special',
      badgeTone: 'blue',
      name: '₹20 Instant Voucher',
      shortDescription: 'Redeemable Digital Reward Voucher',
      fullDescription:
        'Designed for everyday VELOOP Token holders. Use your accumulated Tokens for a high-chance reward pool with 50 total winners.',
      prizeValue: '₹20 Voucher Value',
      image: '/assets/amazon-20.png',
      fallbackEmoji: '🪙',
      participants: 1640,
      remainingDaysText: '4d : 10h : 30m',
      endDate: daysFromNow(4, 10, 30),
      winnerCount: 50,
      prizeType: PRIZE_TYPES.DIGITAL,
      claimType: PRIZE_TYPES.DIGITAL,
      entryFee: 2000,
      entryCurrency: 'Tokens',
      deliveryInfo: 'Delivered electronically via email once claim verification is complete.',
      featured: false,
    },
  ],
};

// Winners for current giveaway (ONLY displayed when status === ENDED)
// Strictly 1 iPhone winner, multiple winners for other tiers.
export const CURRENT_ENDED_WINNERS = [
  {
    id: 'WIN-CUR-01',
    giveawayId: 'GW-2026-11',
    giveawayName: 'November Rewards Festival',
    userId: 'VE90442',
    maskedId: 'VE****42',
    prizeId: 'PRIZE-001',
    prizeName: 'iPhone 15 Pro',
    prizePosition: '1st Prize',
    prizeType: PRIZE_TYPES.PHYSICAL,
    date: 'Nov 30, 2026',
    claimDeadlineDays: 7,
    status: 'Verified Winner',
  },
  {
    id: 'WIN-CUR-02',
    giveawayId: 'GW-2026-11',
    giveawayName: 'November Rewards Festival',
    userId: 'VE10025', // Matches logged-in demo user (Physical Prize Claim Demo)
    maskedId: 'VE****25',
    prizeId: 'PRIZE-002',
    prizeName: 'Apple Watch Series 9',
    prizePosition: '2nd Prize',
    prizeType: PRIZE_TYPES.PHYSICAL,
    date: 'Nov 30, 2026',
    claimDeadlineDays: 7,
    status: 'Verified Winner',
  },
  {
    id: 'WIN-CUR-03',
    giveawayId: 'GW-2026-11',
    giveawayName: 'November Rewards Festival',
    userId: 'VE44191',
    maskedId: 'VE****91',
    prizeId: 'PRIZE-002',
    prizeName: 'Apple Watch Series 9',
    prizePosition: '2nd Prize',
    prizeType: PRIZE_TYPES.PHYSICAL,
    date: 'Nov 30, 2026',
    claimDeadlineDays: 7,
    status: 'Verified Winner',
  },
  {
    id: 'WIN-CUR-04',
    giveawayId: 'GW-2026-11',
    giveawayName: 'November Rewards Festival',
    userId: 'VE77827',
    maskedId: 'VE****27',
    prizeId: 'PRIZE-003',
    prizeName: 'AirPods Pro 2',
    prizePosition: '3rd Prize',
    prizeType: PRIZE_TYPES.PHYSICAL,
    date: 'Nov 30, 2026',
    claimDeadlineDays: 7,
    status: 'Verified Winner',
  },
  {
    id: 'WIN-CUR-05',
    giveawayId: 'GW-2026-11',
    giveawayName: 'November Rewards Festival',
    userId: 'VE61209',
    maskedId: 'VE****09',
    prizeId: 'PRIZE-004',
    prizeName: '₹2,000 Amazon Gift Card',
    prizePosition: 'Lucky Draw',
    prizeType: PRIZE_TYPES.GIFT_CARD,
    date: 'Nov 30, 2026',
    claimDeadlineDays: 7,
    status: 'Verified Winner',
  },
];

// Alternate winner entry for previewing the Amazon Gift Card claim modal
export const GIFT_CARD_WINNER_DEMO = {
  id: 'WIN-GIFT-DEMO',
  giveawayId: 'GW-2026-11',
  giveawayName: 'November Rewards Festival',
  userId: 'VE10025',
  maskedId: 'VE****25',
  prizeId: 'PRIZE-004',
  prizeName: '₹2,000 Amazon Gift Card',
  prizePosition: 'Lucky Draw',
  prizeType: PRIZE_TYPES.GIFT_CARD,
  date: 'Nov 30, 2026',
  claimDeadlineDays: 7,
  status: 'Verified Winner',
};

// Previous completed giveaways & their winners (for Previous Winners Tab)
export const PREVIOUS_WINNERS = [
  {
    id: 'PREV-01',
    giveawayId: 'GW-2026-10',
    giveawayName: 'October Grand Rush',
    maskedId: 'VE****82',
    prizeName: 'iPhone 15 Pro',
    prizeCategory: '1st Prize • Physical',
    date: '15 Oct 2026',
    status: 'Prize Delivered',
  },
  {
    id: 'PREV-02',
    giveawayId: 'GW-2026-10',
    giveawayName: 'October Grand Rush',
    maskedId: 'VE****42',
    prizeName: 'Apple Watch Series 9',
    prizeCategory: '2nd Prize • Physical',
    date: '15 Oct 2026',
    status: 'Prize Delivered',
  },
  {
    id: 'PREV-03',
    giveawayId: 'GW-2026-10',
    giveawayName: 'October Grand Rush',
    maskedId: 'VE****19',
    prizeName: 'AirPods Pro 2',
    prizeCategory: '3rd Prize • Physical',
    date: '15 Oct 2026',
    status: 'Prize Delivered',
  },
  {
    id: 'PREV-04',
    giveawayId: 'GW-2026-09',
    giveawayName: 'September Rewards Wave',
    maskedId: 'VE****63',
    prizeName: '₹2,000 Amazon Gift Card',
    prizeCategory: 'Lucky Draw • Gift Card',
    date: '10 Sep 2026',
    status: 'Voucher Sent',
  },
  {
    id: 'PREV-05',
    giveawayId: 'GW-2026-09',
    giveawayName: 'September Rewards Wave',
    maskedId: 'VE****07',
    prizeName: 'iPhone 15 Pro',
    prizeCategory: '1st Prize • Physical',
    date: '10 Sep 2026',
    status: 'Prize Delivered',
  },
  {
    id: 'PREV-06',
    giveawayId: 'GW-2026-08',
    giveawayName: 'August Reward Rush',
    maskedId: 'VE****51',
    prizeName: '₹500 Amazon Gift Card',
    prizeCategory: 'Bonus Draw • Gift Card',
    date: '05 Aug 2026',
    status: 'Voucher Sent',
  },
];

// Winner Announcement Slider Messages (Fictional demo records — never exposes PII)
export const WINNER_SLIDER_MESSAGES = [
  { id: 'msg-1', maskedId: 'VE****21', prize: 'iPhone 15 Pro', giveaway: 'October Grand Rush' },
  { id: 'msg-2', maskedId: 'VE****83', prize: 'Apple Watch Series 9', giveaway: 'October Grand Rush' },
  { id: 'msg-3', maskedId: 'VE****54', prize: 'AirPods Pro 2', giveaway: 'September Rewards' },
  { id: 'msg-4', maskedId: 'VE****92', prize: '₹2,000 Amazon Gift Card', giveaway: 'September Rewards' },
  { id: 'msg-5', maskedId: 'VE****16', prize: '₹500 Amazon Gift Card', giveaway: 'August Reward Rush' },
];

export const HOW_TO_PARTICIPATE_STEPS = [
  {
    number: '01',
    title: 'Sign Up / Login',
    description: 'Create your VELOOP Rewards account or sign in to access active giveaways.',
    icon: 'user',
    accent: 'purple',
  },
  {
    number: '02',
    title: 'Complete Tasks & Earn',
    description: 'Complete eligible platform activities to earn VEs, SVEs, and Tokens.',
    icon: 'target',
    accent: 'blue',
  },
  {
    number: '03',
    title: 'Review & Join Giveaway',
    description: 'Open any prize page, review the entry fee & rules, and confirm participation.',
    icon: 'ticket',
    accent: 'emerald',
  },
  {
    number: '04',
    title: 'Win & Claim Rewards',
    description: 'Verified winners are announced after the countdown ends and can claim prizes securely.',
    icon: 'trophy',
    accent: 'gold',
  },
];

export const INDIVIDUAL_HOW_IT_WORKS_STEPS = [
  { number: '01', title: 'Review the Giveaway', description: 'Check the prize specs, number of winners, and remaining time.' },
  { number: '02', title: 'Check Your Eligibility', description: 'Ensure you are logged in and have enough required VEs, SVEs, or Tokens.' },
  { number: '03', title: 'Confirm Entry Fee', description: 'Review your post-join balance in the confirmation modal before committing.' },
  { number: '04', title: 'Participation Recorded', description: 'Your verified entry is securely locked in for this giveaway event.' },
  { number: '05', title: 'Wait for Countdown End', description: 'Track live remaining time until entries close automatically.' },
  { number: '06', title: 'Winners Announced', description: 'Winners are selected transparently once the giveaway concludes.' },
  { number: '07', title: 'Claim Your Prize', description: 'If your user ID matches the winner list, submit your claim within 7 days.' },
];

export const GIVEAWAY_RULES = [
  {
    title: 'Eligibility',
    content: 'Open to registered and verified VELOOP Rewards users in good standing. Users must be logged in before participating.',
  },
  {
    title: 'Participation Requirements & Entry Rules',
    content: 'Each giveaway specifies its exact required currency (VEs, SVEs, or Tokens) and entry fee upfront. Currently configured as one participation per user per giveaway event (placeholder rule pending final VELOOP policy).',
  },
  {
    title: 'Winner Selection & Transparency',
    content: 'Winners are selected strictly after the giveaway ends. The 1st Prize (iPhone) has 1 winner, while secondary prizes have clearly stated winner counts.',
  },
  {
    title: 'Prize Claim Period',
    content: 'Selected winners have 7 days from announcement to submit valid fulfillment details (shipping address for physical prizes, email address for digital gift cards).',
  },
  {
    title: 'Entry Fee & Refund Policy',
    content: '[Placeholder — Pending Final VELOOP Policy Confirmation]: Entry fees deducted upon confirmed participation are subject to VELOOP Rewards official terms and conditions.',
  },
  {
    title: 'Disqualification & Anti-Abuse Policy',
    content: 'Suspicious activity, automated bots, multiple fake accounts, or rule violations will result in immediate disqualification without reward eligibility.',
  },
];

export const GIVEAWAY_FAQS = [
  {
    q: 'How do I participate in a VELOOP giveaway?',
    a: 'Click "Join Now" on any prize card to open its dedicated giveaway details page. Review the prize details, entry currency (VEs, SVEs, or Tokens), rules, and confirm your participation.',
  },
  {
    q: 'How are winners selected?',
    a: 'Once a giveaway timer ends, eligible entries are finalized and winners are selected transparently by VELOOP Rewards according to each prize’s configured winner count.',
  },
  {
    q: 'When are winners announced?',
    a: 'Winners are never shown while a giveaway is still live. Announcements appear in the Winners tab immediately after the giveaway closes and verification completes.',
  },
  {
    q: 'What happens if I win?',
    a: 'When you log into your VELOOP account, a dedicated "Congratulations!" banner and "Claim Your Prize" button will automatically appear exclusively for your winning account.',
  },
  {
    q: 'How do I claim my prize?',
    a: 'Physical prize winners submit their delivery address via the secure Claim Modal. Amazon Gift Card winners only need to provide their email address—no shipping address required.',
  },
  {
    q: 'Can I participate in multiple giveaways?',
    a: 'Yes! You can join different prize giveaways as long as you meet each giveaway’s specific entry balance requirement. Duplicate entries in the exact same event are restricted by default.',
  },
  {
    q: 'What happens after the giveaway ends?',
    a: 'New entries close, winners are revealed in the Winners tab, and once the next giveaway begins, past winners move seamlessly into the Previous Winners archive.',
  },
];

export const TRUST_POINTS = [
  {
    title: '100% Transparent',
    description: 'Entry fees, winner limits, and participation rules are always displayed clearly upfront.',
    icon: 'shield',
    accent: 'purple',
  },
  {
    title: 'Secure & Private',
    description: 'Public winner lists only display masked IDs. Fulfillment details are kept strictly private.',
    icon: 'lock',
    accent: 'blue',
  },
  {
    title: 'Fair Participation',
    description: 'Every eligible entry follows clear guidelines with active anti-abuse safeguards.',
    icon: 'check',
    accent: 'emerald',
  },
  {
    title: 'Reward Transparency',
    description: 'Exact prize specifications and claim timelines are provided before you ever join.',
    icon: 'award',
    accent: 'amber',
  },
];