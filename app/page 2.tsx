import React, { useMemo, useState } from "react";

/**
 * PesaZetu — Single-Page Next.js / React Branding Landing Page
 * Palette:
 *   - Brand Crimson / Maroon: #B02441
 *   - Sky / Royal Blue: #3B91FE / #0D47A1
 *   - Warm Apricot / Amber: #F8BE7E / #F57C00
 *   - Crisp Alabaster / White Canvas, Slate Ink (#0F172A), Flat Hairline Borders
 */

const WALLET_SCOPES = [
  {
    id: "all",
    label: "All Wallets",
    balance: "Ksh 284,650.00",
    income: "Ksh 195,000.00",
    expense: "Ksh 112,350.00",
    badge: "Combined Household",
    accent: "#1D4ED8",
  },
  {
    id: "my",
    label: "My Wallet",
    balance: "Ksh 96,400.00",
    income: "Ksh 85,000.00",
    expense: "Ksh 34,100.00",
    badge: "Personal • Kamau",
    accent: "#2563EB",
  },
  {
    id: "spouse",
    label: "Spouse Wallet",
    balance: "Ksh 74,250.00",
    income: "Ksh 70,000.00",
    expense: "Ksh 29,850.00",
    badge: "Personal • Wanjiku",
    accent: "#EA580C",
  },
  {
    id: "shared",
    label: "Shared Wallet",
    balance: "Ksh 114,000.00",
    income: "Ksh 40,000.00",
    expense: "Ksh 48,400.00",
    badge: "Household Pool",
    accent: "#F97316",
  },
];

const APP_SCREENS = [
  {
    id: "transactions",
    title: "Transactions & Attribution",
    subtitle: "Every M-Pesa, bank, and cash entry tagged with who added it.",
    tag: "Offline-First",
  },
  {
    id: "sms-prompt",
    title: "Smart M-Pesa SMS Prompt",
    subtitle:
      'Auto-classifies "Confirmed, you have received..." (Income) & "Confirmed. Kshxxx.xx sent to..." (Expense).',
    tag: "SMS Parser",
  },
  {
    id: "calendar",
    title: "Calendar & Insights Graphs",
    subtitle: "Daily, Weekly, Monthly, Quarterly & Yearly filters plus spending graphs.",
    tag: "Date Insights",
  },
  {
    id: "wallets",
    title: "Budgets, Targets, Debts & Assets",
    subtitle: "My/Spouse/Shared Wallet sync, family goals, loans & household assets.",
    tag: "Spouse Sync",
  },
];

const SAMPLE_TRANSACTIONS = [
  {
    id: "t1",
    title: "Carrefour Junction",
    category: "Food & Groceries",
    wallet: "Shared Wallet",
    scope: "shared",
    author: "Wanjiku",
    time: "Today, 14:22",
    amount: "-Ksh 6,420.00",
    type: "expense",
    ref: "MPESA • QKL92M",
  },
  {
    id: "t2",
    title: "Salary Deposit",
    category: "Income",
    wallet: "My Wallet",
    scope: "my",
    author: "Kamau",
    time: "Today, 09:05",
    amount: "+Ksh 85,000.00",
    type: "income",
    ref: "NCBA Bank",
  },
  {
    id: "t3",
    title: "KPLC Prepaid Token",
    category: "Utilities & Bills",
    wallet: "Shared Wallet",
    scope: "shared",
    author: "Kamau",
    time: "Yesterday",
    amount: "-Ksh 2,500.00",
    type: "expense",
    ref: "MPESA • PXT41R",
  },
  {
    id: "t4",
    title: "Client Retainer",
    category: "Freelance",
    wallet: "Spouse Wallet",
    scope: "spouse",
    author: "Wanjiku",
    time: "23 Dec",
    amount: "+Ksh 32,000.00",
    type: "income",
    ref: "MPESA • RNB08K",
  },
];

const NUMBERED_FEATURES = [
  {
    num: "01",
    title: "Spouse Sync & Visibility",
    desc: "My Wallet, Spouse Wallet, and Shared Wallet sync offline with clear author attribution on every record.",
    accent: "#2563EB",
  },
  {
    num: "02",
    title: "M-Pesa & Bank SMS Prompts",
    desc: 'Instant prompt parsing "Confirmed, you have received..." as Income and "Confirmed. Kshxxx.xx sent to..." as Expense.',
    accent: "#EA580C",
  },
  {
    num: "03",
    title: "Budgets, Targets, Debts & Assets",
    desc: "Track monthly thresholds, savings goals, loans owed or receivable, and household assets with Insights graphs.",
    accent: "#1D4ED8",
  },
  {
    num: "04",
    title: "CSV, JSON & Drive Snapshots",
    desc: "Export spreadsheets, lock with passcode or biometrics, and automate Google Drive & JSON backups.",
    accent: "#F97316",
  },
];

const PRICING_TIERS = [
  {
    id: "personal",
    name: "Personal Free Plan",
    price: "Free",
    priceNote: "Ksh 0 • One-time",
    billingLabel: "No payment required",
    description:
      "Unlimited personal wallets & categories with CSV export, passcode lock, and core insights.",
    features: [
      "Unlimited personal wallets & categories",
      "CSV export & passcode lock",
      "Custom filters (Daily, Weekly, Monthly, Quarterly, Yearly)",
      "Calendar View & Insights with graphs",
      "Budgets, savings targets & debt reminders",
      "1 Recurring Expenditure • Has Ads",
    ],
    cta: "Start Free on Google Play",
    highlighted: false,
  },
  {
    id: "household-pro",
    name: "Household Pro",
    price: "Ksh 2,999",
    priceNote: "One-time via Google Play",
    billingLabel: "No recurring subscription",
    description:
      "Everything in Personal Free plus ad-free spouse sync, M-Pesa SMS parser, biometrics, assets & Drive snapshots.",
    features: [
      "Everything in Personal Free Plan",
      "No Ads & Unlimited Recurring Transactions",
      "M-Pesa & bank SMS prompt parser",
      "Biometric unlock",
      "My Wallet, Spouse Wallet & Shared Wallet sync",
      "Real-time spouse attribution & offline queue",
      "Household assets management",
      "Automated Google Drive & JSON snapshots",
    ],
    cta: "Pay Once, Unlock Forever",
    highlighted: true,
  },
  {
    id: "micro-biz",
    name: "Micro-Biz",
    price: "Ksh 3,999",
    priceNote: "One-time via Google Play",
    billingLabel: "No recurring subscription",
    description:
      "Everything in Personal Free & Household Pro plus work vs. family separation, reconciliation & priority support.",
    features: [
      "Everything in Personal Free & Household Pro",
      "Work vs. family account separation",
      "Multi-wallet reconciliation & search",
      "Priority Kenya support",
      "Multi-account business reporting",
    ],
    cta: "Pay Once, Unlock Forever",
    highlighted: false,
  },
];

const COMPARISON_ROWS = [
  {
    feature: "Billing Model (Google Play)",
    personal: "Free (Ksh 0)",
    pro: "Ksh 2,999 Once",
    biz: "Ksh 3,999 Once",
  },
  {
    feature: "Unlimited Personal Wallets & Categories",
    personal: "Included",
    pro: "Included",
    biz: "Included",
  },
  {
    feature: "CSV Export, Passcode, Calendar & Graphs",
    personal: "Included",
    pro: "Included",
    biz: "Included",
  },
  {
    feature: "Recurring Expenditures",
    personal: "1 Recurring (Has Ads)",
    pro: "Unlimited (No Ads)",
    biz: "Unlimited (No Ads)",
  },
  {
    feature: "M-Pesa & Bank SMS Prompt Parser",
    personal: "—",
    pro: "Included",
    biz: "Included",
  },
  {
    feature: "Biometric Unlock & Spouse Sync",
    personal: "—",
    pro: "Included",
    biz: "Included",
  },
  {
    feature: "Household Assets & Drive/JSON Snapshots",
    personal: "—",
    pro: "Included",
    biz: "Included",
  },
  {
    feature: "Work vs. Family Separation & Reconciliation",
    personal: "—",
    pro: "—",
    biz: "Included",
  },
  {
    feature: "Priority Kenya Support & Biz Reporting",
    personal: "—",
    pro: "—",
    biz: "Included",
  },
];

const NEXTJS_FILES = [
  "app/layout.tsx",
  "app/page.tsx",
  "components/Navbar.tsx",
  "components/Hero.tsx",
  "components/StatsStrip.tsx",
  "components/FeaturesShowcase.tsx",
  "components/ScreenshotsGallery.tsx",
  "components/PricingSection.tsx",
  "components/GooglePlayCheckoutModal.tsx",
  "components/FaqSection.tsx",
];

const FAQS = [
  {
    q: "Are Household Pro (Ksh 2,999) and Micro-Biz (Ksh 3,999) subscriptions?",
    a: "No. Both are one-time Google Play purchases—Pay Once, Unlock Forever with zero monthly or annual subscription renewals.",
  },
  {
    q: "How does the M-Pesa & bank SMS prompt parser work?",
    a: 'When an SMS arrives, PesaZetu classifies "Confirmed, you have received..." as Income and "Confirmed. Kshxxx.xx sent to..." as Expense, prompting you to confirm the category in one tap.',
  },
  {
    q: "Can we use PesaZetu offline and still see who added each record?",
    a: "Yes. Entries queue offline and sync via Supabase once connected, preserving spouse attribution across My Wallet, Spouse Wallet, and Shared Wallet.",
  },
  {
    q: "What is included in the Personal Free Plan?",
    a: "Unlimited personal wallets & categories, CSV export, passcode lock, Daily/Weekly/Monthly/Quarterly/Yearly filters, Calendar View, Insights graphs, budgets, savings targets, debt reminders, 1 recurring expenditure, and ads.",
  },
];

function PesaZetuLogo({ compact = false }) {
  return (
    <a href="#top" className="inline-flex items-center gap-2.5 group focus:outline-none">
      <svg
        width={compact ? 30 : 34}
        height={compact ? 30 : 34}
        viewBox="0 0 48 48"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <path
          d="M7 21L24 7L41 21L37 25L24 14.5L11 25L7 21Z"
          fill="#2563EB"
        />
        <rect x="11" y="22" width="26" height="19" rx="5" fill="#FFEDD5" />
        <circle cx="20" cy="24" r="3" fill="#EA580C" />
        <circle cx="28" cy="24" r="3" fill="#1D4ED8" />
        <rect x="26" y="30" width="13" height="8" rx="3" fill="#F97316" />
        <circle cx="30" cy="34" r="1.6" fill="#FFFFFF" />
      </svg>
      <div className="leading-tight">
        <span className="block text-lg font-extrabold tracking-tight text-slate-900">
          PesaZetu
        </span>
        {!compact && (
          <span className="block text-[10px] font-medium text-slate-500">
            Personal & Household Money Manager
          </span>
        )}
      </div>
    </a>
  );
}

function PhoneMockup({ screenId, activeScopeId, onSelectScope, compact = false }) {
  const scopeObj =
    WALLET_SCOPES.find((s) => s.id === activeScopeId) || WALLET_SCOPES[0];

  const visibleTx = useMemo(() => {
    if (activeScopeId === "all") return SAMPLE_TRANSACTIONS;
    return SAMPLE_TRANSACTIONS.filter((t) => t.scope === activeScopeId);
  }, [activeScopeId]);

  return (
    <div
      className={`mx-auto rounded-[36px] border-[6px] border-slate-900 bg-white text-slate-900 overflow-hidden select-none ${
        compact ? "w-full max-w-[265px]" : "w-full max-w-[310px]"
      }`}
    >
      {/* Notch / Status bar */}
      <div className="flex items-center justify-between px-5 pt-2.5 pb-1.5 text-[10px] font-semibold text-slate-600 bg-white border-b border-slate-100">
        <span>9:41</span>
        <span className="h-3.5 w-16 rounded-full bg-slate-900 inline-block" />
        <span>5G • KES</span>
      </div>

      {/* App Header */}
      <div className="px-4 py-3 bg-[#F8FAFC] border-b border-slate-200/80">
        <div className="flex items-center justify-between">
          <span className="text-[10px] font-bold uppercase tracking-wider text-[#EA580C]">
            {scopeObj.badge}
          </span>
          <span className="rounded-full bg-blue-50 border border-blue-200 px-2 py-0.5 text-[9px] font-semibold text-[#1D4ED8]">
            Synced
          </span>
        </div>
        <div className="mt-1 flex items-baseline justify-between">
          <div className="text-lg font-extrabold tracking-tight text-slate-900">
            {scopeObj.balance}
          </div>
          <span className="text-[10px] font-medium text-slate-500">Monthly</span>
        </div>

        {/* Scope pills inside preview */}
        {onSelectScope && (
          <div className="mt-2.5 flex gap-1 overflow-x-auto pb-0.5">
            {WALLET_SCOPES.map((s) => {
              const active = s.id === activeScopeId;
              return (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => onSelectScope(s.id)}
                  className={`px-2 py-0.5 rounded-full text-[9px] font-semibold whitespace-nowrap border transition ${
                    active
                      ? "bg-[#2563EB] text-white border-[#2563EB]"
                      : "bg-white text-slate-600 border-slate-200 hover:border-slate-300"
                  }`}
                >
                  {s.label.replace(" Wallet", "")}
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* Screen Content */}
      <div className="p-3.5 space-y-2.5 bg-white min-h-[310px]">
        {screenId === "sms-prompt" && (
          <div className="space-y-2.5">
            <div className="rounded-xl border border-orange-200 bg-orange-50/70 p-3">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-bold text-[#EA580C] uppercase">
                  SMS Prompt • Expense
                </span>
                <span className="text-[9px] font-semibold text-slate-500">Auto</span>
              </div>
              <p className="mt-1 text-[11px] leading-snug text-slate-700">
                Confirmed. Ksh 1,850.00 sent to JAVA HOUSE KILIMANI on 25/12/26.
              </p>
              <div className="mt-2.5 flex flex-wrap gap-1.5">
                {["Dining Out", "Groceries", "Transport", "Shared Bill"].map((cat, idx) => (
                  <span
                    key={cat}
                    className={`px-2 py-0.5 rounded-md text-[9.5px] font-semibold border ${
                      idx === 0
                        ? "bg-[#1D4ED8] text-white border-[#1D4ED8]"
                        : "bg-white text-slate-700 border-slate-200"
                    }`}
                  >
                    {cat}
                  </span>
                ))}
              </div>
            </div>
            <div className="rounded-xl border border-slate-200 p-2.5 text-[10.5px]">
              <div className="flex justify-between font-semibold text-slate-800">
                <span>Attribution</span>
                <span className="text-[#EA580C]">Shared Wallet • Kamau</span>
              </div>
              <div className="mt-1 flex justify-between text-slate-500">
                <span>Monthly Dining Budget</span>
                <span>78% used</span>
              </div>
              <div className="mt-1.5 h-1.5 w-full rounded-full bg-slate-100 overflow-hidden">
                <div className="h-full w-[78%] rounded-full bg-[#F97316]" />
              </div>
            </div>
          </div>
        )}

        {screenId === "calendar" && (
          <div className="space-y-2.5">
            <div className="grid grid-cols-7 gap-1 text-center text-[9px] font-bold text-slate-400">
              {["M", "T", "W", "T", "F", "S", "S"].map((d, i) => (
                <span key={i}>{d}</span>
              ))}
            </div>
            <div className="grid grid-cols-7 gap-1 text-center text-[10px]">
              {Array.from({ length: 28 }, (_, idx) => idx + 1).map((day) => {
                const isSelected = day === 25;
                const hasDot = [4, 11, 18, 25].includes(day);
                return (
                  <div
                    key={day}
                    className={`py-1 rounded-lg border ${
                      isSelected
                        ? "bg-[#2563EB] text-white border-[#2563EB] font-bold"
                        : "bg-slate-50/70 text-slate-700 border-slate-100"
                    }`}
                  >
                    <div>{day}</div>
                    {hasDot && (
                      <span
                        className={`block mx-auto h-1 w-1 rounded-full ${
                          isSelected ? "bg-white" : "bg-[#EA580C]"
                        }`}
                      />
                    )}
                  </div>
                );
              })}
            </div>
            <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-2.5">
              <div className="flex items-center justify-between text-[10.5px] font-bold">
                <span>Insights • Monthly</span>
                <span className="text-[#EA580C]">-Ksh 6,420.00</span>
              </div>
              <div className="mt-2 grid grid-cols-5 gap-1 items-end h-9">
                {[45, 70, 55, 90, 62].map((h, i) => (
                  <div
                    key={i}
                    className="rounded-t bg-[#2563EB]"
                    style={{ height: `${h}%` }}
                  />
                ))}
              </div>
            </div>
          </div>
        )}

        {screenId === "wallets" && (
          <div className="space-y-2">
            {[
              { name: "My Wallet", owner: "Kamau", bal: "Ksh 96,400", color: "#2563EB" },
              { name: "Spouse Wallet", owner: "Wanjiku", bal: "Ksh 74,250", color: "#EA580C" },
              { name: "Shared Wallet", owner: "Household", bal: "Ksh 114,000", color: "#1D4ED8" },
            ].map((w) => (
              <div
                key={w.name}
                className="flex items-center justify-between rounded-xl border border-slate-200 p-2.5"
              >
                <div className="flex items-center gap-2.5">
                  <span
                    className="h-7 w-7 rounded-lg flex items-center justify-center text-white text-[10px] font-bold"
                    style={{ backgroundColor: w.color }}
                  >
                    {w.name[0]}
                  </span>
                  <div>
                    <div className="text-[11px] font-bold text-slate-900">{w.name}</div>
                    <div className="text-[9px] text-slate-500">{w.owner}</div>
                  </div>
                </div>
                <div className="text-[11px] font-extrabold text-slate-900">{w.bal}</div>
              </div>
            ))}
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-2.5">
              <div className="flex justify-between text-[10px] font-semibold">
                <span>Family Target & Assets</span>
                <span className="text-[#1D4ED8]">68%</span>
              </div>
              <div className="mt-1.5 h-1.5 w-full rounded-full bg-slate-200 overflow-hidden">
                <div className="h-full w-[68%] rounded-full bg-[#F97316]" />
              </div>
            </div>
          </div>
        )}

        {screenId === "transactions" && (
          <div className="space-y-2">
            <div className="grid grid-cols-2 gap-1.5">
              <div className="rounded-lg border border-blue-200 bg-blue-50/70 p-2">
                <div className="text-[9px] font-semibold text-[#1D4ED8]">Income</div>
                <div className="text-[11px] font-extrabold text-slate-900">
                  {scopeObj.income}
                </div>
              </div>
              <div className="rounded-lg border border-orange-200 bg-orange-50/70 p-2">
                <div className="text-[9px] font-semibold text-[#EA580C]">Expense</div>
                <div className="text-[11px] font-extrabold text-slate-900">
                  {scopeObj.expense}
                </div>
              </div>
            </div>

            {visibleTx.map((tx) => (
              <div
                key={tx.id}
                className="flex items-center justify-between rounded-xl border border-slate-200/90 px-2.5 py-2"
              >
                <div className="min-w-0 pr-2">
                  <div className="truncate text-[11px] font-bold text-slate-900">
                    {tx.title}
                  </div>
                  <div className="truncate text-[9px] text-slate-500">
                    {tx.category} • {tx.author}
                  </div>
                </div>
                <div className="text-right shrink-0">
                  <div
                    className={`text-[10.5px] font-extrabold ${
                      tx.type === "income" ? "text-[#1D4ED8]" : "text-[#EA580C]"
                    }`}
                  >
                    {tx.amount}
                  </div>
                  <div className="text-[8.5px] text-slate-400">{tx.wallet}</div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default function PesaZetuLandingPage() {
  const [activeScope, setActiveScope] = useState("all");
  const [activeScreen, setActiveScreen] = useState("transactions");
  const [lightboxScreenId, setLightboxScreenId] = useState(null);
  const [billingMode, setBillingMode] = useState("one-time");
  const [regionLabel, setRegionLabel] = useState("KE • English");
  const [openFaq, setOpenFaq] = useState(0);
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedTier, setSelectedTier] = useState(PRICING_TIERS[1]);
  const [emailInput, setEmailInput] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const openGooglePlayModal = (tier) => {
    setSelectedTier(tier);
    setSubmitted(false);
    setModalOpen(true);
  };

  const lightboxScreen = useMemo(
    () => APP_SCREENS.find((s) => s.id === lightboxScreenId) || null,
    [lightboxScreenId]
  );

  return (
    <div
      id="top"
      className="min-h-screen bg-white text-slate-900 selection:bg-[#2563EB]/15 selection:text-[#1D4ED8]"
    >
      {/* Sticky Top Navigation */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur border-b border-slate-200/80">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 sm:px-6 h-16">
          <PesaZetuLogo />

          <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-600">
            <a href="#features" className="hover:text-slate-900 transition">
              Features
            </a>
            <a href="#spouse-sync" className="hover:text-slate-900 transition">
              Spouse Sync
            </a>
            <a href="#screens" className="hover:text-slate-900 transition">
              App Screens
            </a>
            <a href="#pricing" className="hover:text-slate-900 transition">
              Plans
            </a>
            <a href="#faq" className="hover:text-slate-900 transition">
              FAQ
            </a>
          </nav>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() =>
                setRegionLabel((prev) =>
                  prev === "KE • English" ? "KE • Kiswahili" : "KE • English"
                )
              }
              className="hidden sm:inline-flex items-center gap-1.5 rounded-full border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 transition"
            >
              <span>{regionLabel}</span>
            </button>
            <button
              type="button"
              onClick={() => openGooglePlayModal(PRICING_TIERS[1])}
              className="rounded-full bg-[#2563EB] px-4 py-2 text-xs sm:text-sm font-semibold text-white hover:bg-[#1D4ED8] transition"
            >
              Unlock Forever
            </button>
          </div>
        </div>
      </header>

      {/* Hero Band */}
      <section className="relative overflow-hidden border-b border-slate-200/70 bg-gradient-to-br from-[#EFF6FF] via-white to-[#FFF7ED]">
        <div className="mx-auto grid max-w-6xl grid-cols-1 lg:grid-cols-12 gap-10 items-center px-4 sm:px-6 py-14 lg:py-20">
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#2563EB]/20 bg-[#2563EB]/5 px-3.5 py-1 text-xs font-semibold text-[#1D4ED8]">
              <span className="h-2 w-2 rounded-full bg-[#EA580C]" />
              Google Play One-Time Unlock • No Subscriptions
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-[56px] font-extrabold tracking-tight text-slate-900 leading-[1.08]">
              PesaZetu — Your Complete{" "}
              <span className="text-[#2563EB]">Personal &amp; Household</span>{" "}
              <span className="text-[#EA580C]">Money Manager</span>
            </h1>

            <p className="max-w-xl text-base sm:text-lg text-slate-600 leading-relaxed">
              Parse M-Pesa and bank SMS prompts automatically, sync My Wallet, Spouse
              Wallet, and Shared Wallet offline, and manage budgets, savings targets,
              debts, and household assets in one app.
            </p>

            {/* Primary CTAs */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={() => openGooglePlayModal(PRICING_TIERS[1])}
                className="inline-flex items-center gap-2.5 rounded-xl bg-[#EA580C] px-5 py-3 text-sm font-bold text-white hover:bg-[#C2410C] transition"
              >
                <span>Pay Once, Unlock Forever</span>
                <span className="rounded bg-white/20 px-1.5 py-0.5 text-[11px]">
                  Google Play
                </span>
              </button>

              <a
                href="#pricing"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-900 hover:bg-slate-50 transition"
              >
                <span>Compare 3 Plans</span>
              </a>
            </div>

            {/* Social Proof Row */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <div className="flex -space-x-2">
                {[
                  { initials: "WM", bg: "#1D4ED8" },
                  { initials: "KO", bg: "#EA580C" },
                  { initials: "AN", bg: "#2563EB" },
                  { initials: "JM", bg: "#F97316" },
                ].map((av) => (
                  <div
                    key={av.initials}
                    className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-white text-[11px] font-bold text-white"
                    style={{ backgroundColor: av.bg }}
                  >
                    {av.initials}
                  </div>
                ))}
                <div className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-white bg-slate-900 text-[10px] font-bold text-white">
                  +12k
                </div>
              </div>
              <p className="text-sm text-slate-600">
                Trusted by <strong className="text-slate-900">12,000+</strong> Kenyan
                families, spouses &amp; micro-businesses
              </p>
            </div>
          </div>

          {/* Interactive Hero Phone */}
          <div className="lg:col-span-5">
            <div className="lg:rotate-[-1.5deg] transition-transform duration-300 hover:rotate-0">
              <PhoneMockup
                screenId={activeScreen}
                activeScopeId={activeScope}
                onSelectScope={setActiveScope}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Stats / Trust Strip */}
      <section className="border-b border-slate-200/70 bg-white">
        <div className="mx-auto grid max-w-6xl grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-slate-200/80 px-4 sm:px-6 py-8">
          <div className="py-3 sm:py-0 sm:pr-6">
            <div className="text-3xl font-extrabold text-[#1D4ED8]">Ksh 0 / Once</div>
            <div className="text-sm font-medium text-slate-600">
              Free Personal Tier • No Subscription Traps
            </div>
          </div>
          <div className="py-3 sm:py-0 sm:px-6">
            <div className="text-3xl font-extrabold text-[#EA580C]">My / Spouse / Shared</div>
            <div className="text-sm font-medium text-slate-600">
              Offline-First Sync with Author Attribution
            </div>
          </div>
          <div className="py-3 sm:py-0 sm:pl-6">
            <div className="text-3xl font-extrabold text-[#2563EB]">CSV • JSON • Drive</div>
            <div className="text-sm font-medium text-slate-600">
              Exports, Biometrics &amp; Snapshot Backups
            </div>
          </div>
        </div>
      </section>

      {/* Asymmetric Feature Spotlight (Spouse Sync) */}
      <section id="spouse-sync" className="mx-auto max-w-6xl px-4 sm:px-6 py-16 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-5">
            <span className="text-xs font-bold uppercase tracking-widest text-[#2563EB]">
              Why Households Switch to PesaZetu
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900">
              Built for Personal Freedom &amp; Total Spouse Visibility
            </h2>
            <p className="text-slate-600 leading-relaxed">
              Separate <strong>My Wallet</strong>, <strong>Spouse Wallet</strong>, and{" "}
              <strong>Shared Wallet</strong> while keeping every entry attributed to the
              partner who recorded it—even offline.
            </p>
            <ul className="space-y-3 text-sm text-slate-700">
              {[
                'M-Pesa SMS parser: "Confirmed, you have received..." → Income, "Confirmed. Kshxxx.xx sent to..." → Expense',
                "Custom filters: Daily, Weekly, Monthly, Quarterly & Yearly with graphs",
                "Budgets, savings targets, debt reminders & household assets management",
              ].map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <span className="mt-1 h-2 w-2 rounded-full bg-[#EA580C] shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <div className="flex flex-wrap gap-3 pt-2">
              <button
                type="button"
                onClick={() => openGooglePlayModal(PRICING_TIERS[1])}
                className="rounded-xl bg-[#2563EB] px-5 py-3 text-sm font-semibold text-white hover:bg-[#1D4ED8] transition"
              >
                Pay Once, Unlock Forever
              </button>
              <a
                href="#screens"
                className="rounded-xl border border-slate-300 px-5 py-3 text-sm font-semibold text-slate-800 hover:bg-slate-50 transition"
              >
                Inspect App Screens
              </a>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="rounded-3xl border border-slate-200 bg-gradient-to-br from-[#EFF6FF] via-white to-[#FFF7ED] p-6 sm:p-8">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <PhoneMockup screenId="wallets" activeScopeId="shared" compact />
                <div className="flex flex-col justify-between gap-3">
                  <div className="rounded-2xl border border-slate-200 bg-white p-4">
                    <div className="text-xs font-bold text-[#1D4ED8]">
                      Shared Household Ledger
                    </div>
                    <p className="mt-1 text-xs text-slate-600">
                      Rent, groceries, school fees, and KPLC tokens tracked in one pool.
                    </p>
                  </div>
                  <div className="rounded-2xl border border-slate-200 bg-white p-4">
                    <div className="text-xs font-bold text-[#EA580C]">
                      Biometrics &amp; Drive Backup
                    </div>
                    <p className="mt-1 text-xs text-slate-600">
                      Biometric unlock plus automated Google Drive &amp; JSON snapshots.
                    </p>
                  </div>
                  <PhoneMockup screenId="sms-prompt" activeScopeId="all" compact />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4-Column Numbered Feature Grid */}
      <section id="features" className="border-y border-slate-200/70 bg-[#F8FAFC]">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 py-16">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-bold uppercase tracking-widest text-[#EA580C]">
              Core Capabilities
            </span>
            <h2 className="mt-2 text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900">
              Everything a Kenyan Household Needs
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {NUMBERED_FEATURES.map((feat) => (
              <div
                key={feat.num}
                className="rounded-2xl border border-slate-200 bg-white p-6"
              >
                <div
                  className="inline-flex h-9 w-9 items-center justify-center rounded-xl text-xs font-extrabold text-white"
                  style={{ backgroundColor: feat.accent }}
                >
                  {feat.num}
                </div>
                <h3 className="mt-4 text-base font-bold text-slate-900">
                  {feat.title}
                </h3>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                  {feat.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive App Interface Showcase + Lightbox Trigger */}
      <section id="screens" className="mx-auto max-w-6xl px-4 sm:px-6 py-16 lg:py-20">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-[#2563EB]">
              Interactive Screenshots
            </span>
            <h2 className="mt-2 text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900">
              Checkout Our App Interface
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {APP_SCREENS.map((scr) => {
              const active = scr.id === activeScreen;
              return (
                <button
                  key={scr.id}
                  type="button"
                  onClick={() => setActiveScreen(scr.id)}
                  className={`rounded-full px-3.5 py-2 text-xs font-semibold border transition ${
                    active
                      ? "bg-[#2563EB] text-white border-[#2563EB]"
                      : "bg-white text-slate-700 border-slate-200 hover:bg-slate-50"
                  }`}
                >
                  {scr.title.split(" & ")[0]}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {APP_SCREENS.map((scr) => {
            const isSelected = scr.id === activeScreen;
            return (
              <div
                key={scr.id}
                onClick={() => setActiveScreen(scr.id)}
                className={`cursor-pointer rounded-2xl border p-4 transition ${
                  isSelected
                    ? "border-[#2563EB] bg-[#F8FAFF]"
                    : "border-slate-200 bg-white hover:border-slate-300"
                }`}
              >
                <div className="flex items-center justify-between mb-3">
                  <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-[10px] font-bold text-slate-700">
                    {scr.tag}
                  </span>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setLightboxScreenId(scr.id);
                    }}
                    className="text-[10px] font-bold text-[#EA580C] hover:underline"
                  >
                    Expand
                  </button>
                </div>
                <PhoneMockup
                  screenId={scr.id}
                  activeScopeId={activeScope}
                  compact
                />
                <h3 className="mt-4 text-sm font-bold text-slate-900">
                  {scr.title}
                </h3>
                <p className="mt-1 text-xs text-slate-600 leading-relaxed">
                  {scr.subtitle}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Pricing / 3 Plans + Comparison Table */}
      <section id="pricing" className="border-y border-slate-200/70 bg-[#F8FAFC]">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 py-16">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-[#EA580C]">
                Google Play One-Time Pricing
              </span>
              <h2 className="mt-2 text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900">
                Pay Once, Unlock Forever
              </h2>
              <p className="mt-2 text-sm text-slate-600">
                Explicit Google Play one-time billing disclosure: no monthly or annual
                subscriptions.
              </p>
            </div>

            <div className="inline-flex rounded-xl border border-slate-200 bg-white p-1 text-xs font-semibold">
              <button
                type="button"
                onClick={() => setBillingMode("one-time")}
                className={`rounded-lg px-3.5 py-2 transition ${
                  billingMode === "one-time"
                    ? "bg-[#2563EB] text-white"
                    : "text-slate-600 hover:text-slate-900"
                }`}
              >
                One-Time Purchase
              </button>
              <button
                type="button"
                onClick={() => setBillingMode("play-note")}
                className={`rounded-lg px-3.5 py-2 transition ${
                  billingMode === "play-note"
                    ? "bg-[#EA580C] text-white"
                    : "text-slate-600 hover:text-slate-900"
                }`}
              >
                Unlock Forever via Google Play
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {PRICING_TIERS.map((tier) => (
              <div
                key={tier.id}
                className={`rounded-2xl border p-7 flex flex-col justify-between bg-white ${
                  tier.highlighted ? "border-[#2563EB]" : "border-slate-200"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-lg font-extrabold text-slate-900">
                      {tier.name}
                    </h3>
                    {tier.highlighted && (
                      <span className="rounded-full bg-orange-50 border border-orange-200 px-2.5 py-0.5 text-[11px] font-bold text-[#EA580C]">
                        Most Popular
                      </span>
                    )}
                  </div>

                  <div className="mt-4 flex items-baseline gap-2">
                    <span className="text-3xl font-extrabold text-slate-900">
                      {tier.price}
                    </span>
                    <span className="text-xs font-semibold text-slate-500">
                      {tier.priceNote}
                    </span>
                  </div>
                  <div className="mt-1 text-[11px] font-semibold text-[#1D4ED8]">
                    {billingMode === "play-note"
                      ? "Unlock Forever via Google Play • 0 renewals"
                      : tier.billingLabel}
                  </div>
                  <p className="mt-3 text-sm text-slate-600">{tier.description}</p>

                  <ul className="mt-6 space-y-2.5 text-sm text-slate-700">
                    {tier.features.map((f) => (
                      <li key={f} className="flex items-start gap-2">
                        <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-[#EA580C] shrink-0" />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() => openGooglePlayModal(tier)}
                  className={`mt-7 w-full rounded-xl py-3 text-sm font-bold transition ${
                    tier.id === "personal"
                      ? "bg-slate-900 text-white hover:bg-slate-800"
                      : tier.highlighted
                      ? "bg-[#EA580C] text-white hover:bg-[#C2410C]"
                      : "bg-[#2563EB] text-white hover:bg-[#1D4ED8]"
                  }`}
                >
                  {tier.cta}
                </button>
              </div>
            ))}
          </div>

          {/* Plan Comparison Table */}
          <div className="mt-12 overflow-x-auto rounded-2xl border border-slate-200 bg-white">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50 text-xs font-bold uppercase tracking-wider text-slate-600">
                  <th className="py-3.5 px-4">Feature Comparison</th>
                  <th className="py-3.5 px-4">Personal Free</th>
                  <th className="py-3.5 px-4 text-[#EA580C]">Household Pro</th>
                  <th className="py-3.5 px-4 text-[#1D4ED8]">Micro-Biz</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {COMPARISON_ROWS.map((row) => (
                  <tr key={row.feature} className="hover:bg-slate-50/60">
                    <td className="py-3 px-4 font-semibold text-slate-800">
                      {row.feature}
                    </td>
                    <td className="py-3 px-4 text-slate-600">{row.personal}</td>
                    <td className="py-3 px-4 font-semibold text-slate-900">
                      {row.pro}
                    </td>
                    <td className="py-3 px-4 font-semibold text-slate-900">
                      {row.biz}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="mx-auto max-w-4xl px-4 sm:px-6 py-16">
        <div className="text-center mb-10">
          <span className="text-xs font-bold uppercase tracking-widest text-[#2563EB]">
            Questions &amp; Answers
          </span>
          <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-900">
            Frequently Asked Questions
          </h2>
        </div>

        <div className="space-y-3">
          {FAQS.map((item, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div
                key={item.q}
                className="rounded-2xl border border-slate-200 bg-white overflow-hidden"
              >
                <button
                  type="button"
                  onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                  className="flex w-full items-center justify-between px-5 py-4 text-left text-sm sm:text-base font-bold text-slate-900"
                >
                  <span>{item.q}</span>
                  <span className="ml-4 text-[#EA580C]">{isOpen ? "−" : "+"}</span>
                </button>
                {isOpen && (
                  <div className="px-5 pb-4 text-sm text-slate-600 leading-relaxed">
                    {item.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Footer + Next.js App Router Structure */}
      <footer className="border-t border-slate-200 bg-slate-950 text-slate-300">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 py-10 space-y-6">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-sm">
            <div className="flex items-center gap-3">
              <span className="font-extrabold text-white">PesaZetu</span>
              <span className="text-slate-500">•</span>
              <span className="text-slate-400">
                Your complete personal and household money manager.
              </span>
            </div>
            <div className="text-xs text-slate-400">
              Google Play One-Time Unlock • Nairobi, Kenya
            </div>
          </div>

          <div className="flex flex-wrap gap-2 pt-2 border-t border-slate-800">
            {NEXTJS_FILES.map((file) => (
              <span
                key={file}
                className="rounded-md bg-slate-900 border border-slate-800 px-2.5 py-1 text-[11px] font-mono text-slate-300"
              >
                {file}
              </span>
            ))}
          </div>
        </div>
      </footer>

      {/* Screenshot Lightbox */}
      {lightboxScreen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 p-4"
          role="dialog"
          aria-modal="true"
          onClick={() => setLightboxScreenId(null)}
        >
          <div
            className="w-full max-w-md rounded-3xl border border-slate-200 bg-white p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-4">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#2563EB]">
                  {lightboxScreen.tag}
                </span>
                <h3 className="text-lg font-extrabold text-slate-900">
                  {lightboxScreen.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setLightboxScreenId(null)}
                className="rounded-lg px-2.5 py-1 text-sm font-bold text-slate-600 hover:bg-slate-100"
              >
                ✕
              </button>
            </div>
            <PhoneMockup
              screenId={lightboxScreen.id}
              activeScopeId={activeScope}
              onSelectScope={setActiveScope}
            />
            <p className="mt-4 text-xs text-slate-600 text-center">
              {lightboxScreen.subtitle}
            </p>
          </div>
        </div>
      )}

      {/* Google Play One-Time Checkout Modal */}
      {modalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4"
          role="dialog"
          aria-modal="true"
        >
          <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6">
            <div className="flex items-start justify-between">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-[#EA580C]">
                  Google Play • One-Time Purchase
                </span>
                <h3 className="mt-1 text-xl font-extrabold text-slate-900">
                  {selectedTier.name} — {selectedTier.price}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="rounded-lg px-2 py-1 text-sm font-bold text-slate-500 hover:bg-slate-100"
              >
                ✕
              </button>
            </div>

            {submitted ? (
              <div className="mt-5 rounded-xl border border-blue-200 bg-blue-50 p-4 text-sm text-slate-900">
                Google Play unlock link for <strong>{selectedTier.name}</strong> (
                {selectedTier.priceNote}) has been prepared for{" "}
                <strong>{emailInput || "your Google account"}</strong>. No recurring
                subscription will be billed.
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setSubmitted(true);
                }}
                className="mt-5 space-y-4"
              >
                <p className="text-sm text-slate-600">
                  Pay once via Google Play to unlock forever—no monthly or annual
                  subscription. Enter your email to receive the Play Store install &amp;
                  license link.
                </p>
                <input
                  type="email"
                  required
                  value={emailInput}
                  onChange={(e) => setEmailInput(e.target.value)}
                  placeholder="you@example.co.ke"
                  className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-[#2563EB] focus:outline-none"
                />
                <div className="flex gap-2.5">
                  <button
                    type="button"
                    onClick={() => setModalOpen(false)}
                    className="flex-1 rounded-xl border border-slate-300 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="flex-1 rounded-xl bg-[#EA580C] py-2.5 text-sm font-bold text-white hover:bg-[#C2410C]"
                  >
                    {selectedTier.id === "personal"
                      ? "Get Free Link"
                      : "Pay Once, Unlock Forever"}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}