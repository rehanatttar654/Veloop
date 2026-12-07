# VELOOP Rewards — Giveaway Section (Frontend)

A polished, trustworthy, fintech-inspired **Giveaway Section** built for **VELOOP Rewards**, featuring a main Giveaway Hub, dedicated Individual Giveaway Details pages, multi-currency balance verification (`VEs`, `SVEs`, `Tokens`), live countdown timers, winner announcement slider, Winners & Previous Winners tabs, and dynamic prize claim modals.

---

## Features
- **Giveaway Hero & Interactive Banner:** State-aware CTAs (Visitor, Logged-in, Participating, Ended, Upcoming) with restrained Framer Motion animations.
- **Individual Giveaway Details Pages (`/giveaway/:slug`):** Every "Join Now" button routes to a dedicated details page showing full prize specs, exact entry fee & currency, real-time simulated balance verification, insufficient balance state (`Earn More VEs/SVEs/Tokens →`), and an **Entry Fee Confirmation Modal**.
- **Giveaway Lifecycle & Live Countdown:** Supports `ACTIVE`, `ENDED`, and `UPCOMING` states, with automatic transition when the countdown reaches zero and a lifecycle cycle that archives winners into Previous Winners.
- **Winner System & Privacy:** Horizontal auto-rotating Winner Announcement Slider (pauses on hover, masked IDs like `VE****72`), `Winners` tab (honest live state—never displays winners while active), and `Previous Winners` archive.
- **Dynamic Winner Claim Modals:** Visible strictly when `currentUserId === winner.userId`. Driven by `prizeType` (`PHYSICAL` collects shipping address; `GIFT_CARD` / `DIGITAL` collects email only). Supports all 5 claim states (`Not Submitted`, `Submitted`, `Processing`, `Completed`, `Expired`).
- **Custom VELOOP Themed Loader & States:** Branded reward-themed loader with rotating messages, skeleton placeholders, error retry state, and empty states.
- **Fully Responsive:** Tailored layouts for Mobile (`320px+`, swipeable prize carousel), Tablet (`768px+`), Laptop (`1024px+`), Desktop (`1440px+`), and Large Screens (`1920px+`).
- **Reviewer Demo Control Bar:** Floating state switcher to preview all giveaway lifecycle states, user roles, balances, and claim states in 1 click.

---

## Technology Stack
- **React.js** (Hooks & Context API)
- **Vite**
- **Bootstrap 5** (Responsive Grid & Utilities)
- **CSS Modules** (`.module.css`)
- **React Router DOM**
- **Framer Motion**
- **Lucide React**

---

## Installation & Development

```bash
# 1. Clone the repository
git clone https://github.com/YOUR_USERNAME/veloop-giveaway.git
cd veloop-giveaway

# 2. Install dependencies
npm install

# 3. Run local development server
npm run dev

# 4. Build for production
npm run build






src/
├── components/
│   ├── Countdown/
│   ├── DemoControlBar/
│   ├── EntryConfirmModal/
│   ├── FAQ/
│   ├── FeaturedGiveaways/
│   ├── GiveawayHero/
│   ├── GiveawayRules/
│   ├── GiveawayStats/
│   ├── HowToParticipate/
│   ├── Navbar/
│   ├── PrizeCard/
│   ├── PrizeClaimModal/
│   ├── TrustSection/
│   ├── VeloopLoader/
│   ├── WinnerSlider/
│   └── WinnersTabs/
├── context/GiveawayContext.jsx
├── data/giveawayData.js
├── pages/
│   ├── Giveaway/GiveawayPage.jsx
│   ├── GiveawayDetails/GiveawayDetailsPage.jsx
│   └── LoginPlaceholder/LoginPlaceholder.jsx
└── styles/
    ├── variables.css
    └── global.css






    GET /api/giveaways/current
GET /api/giveaways/:id
GET /api/giveaways/:id/winners
GET /api/giveaways/previous
GET /api/giveaways/:id/my-status
POST /api/giveaways/:id/join
POST /api/giveaways/:id/claim