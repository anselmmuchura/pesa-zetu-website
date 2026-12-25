import Link from "next/link";

const PLANS = [
  {
    name: "Personal Free Plan",
    price: "Free",
    note: "Ad-supported • Google Play",
    features: [
      "Unlimited personal wallets & categories",
      "CSV export & passcode lock",
      "Custom filters (Daily, Weekly, Monthly, Quarterly, Yearly)",
      "Calendar View, Insights with graphs, Budgets, savings targets & debt reminders",
      "1 Recurring Expenditure",
    ],
  },
  {
    name: "Household Pro",
    price: "Ksh 2,999",
    note: "Pay Once, Unlock Forever • Google Play",
    features: [
      "Everything in Personal Free Plan, with No Ads",
      "Unlimited recurring transactions",
      "M-Pesa & bank SMS prompt parser",
      "Biometric unlock",
      "My, Spouse & Shared Wallet sync with attribution & offline queue",
      "Household assets management & automated Google Drive / JSON snapshots",
    ],
  },
  {
    name: "Micro-Biz",
    price: "Ksh 3,999",
    note: "Pay Once, Unlock Forever • Google Play",
    features: [
      "Everything in Personal Free & Household Pro",
      "Work vs. family account separation",
      "Multi-wallet reconciliation & search",
      "Priority Kenya support",
    ],
  },
];

export default function HomePage() {
  return (
    <main className="min-h-screen bg-white text-slate-900">
      <header className="border-b border-slate-200">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <Link href="/" className="text-xl font-bold tracking-tight text-blue-700">
            PesaZetu
          </Link>
          <nav className="flex items-center gap-6 text-sm font-medium text-slate-700">
            <a href="#purpose">Purpose</a>
            <a href="#features">Features</a>
            <a href="#pricing">Pricing</a>
            <Link href="/privacy" className="hover:text-blue-700">
              Privacy Policy
            </Link>
          </nav>
        </div>
      </header>

      <section id="purpose" className="mx-auto max-w-6xl px-6 py-16">
        <p className="text-sm font-semibold uppercase tracking-wide text-orange-600">
          Offline-First • Made for Kenya
        </p>
        <h1 className="mt-2 text-4xl font-extrabold tracking-tight sm:text-5xl">
          PesaZetu
        </h1>
        <p className="mt-4 max-w-3xl text-lg text-slate-600">
          PesaZetu is a personal and household money manager mobile application. It
          helps individuals, couples, and micro-businesses track expenses, manage
          My, Spouse, and Shared wallets, set budgets and savings targets, track
          debts and assets, review M-Pesa and bank SMS prompts, and sync records
          offline-first.
        </p>
        <div className="mt-8 flex flex-wrap gap-4">
          <a
            href="#pricing"
            className="rounded-lg bg-blue-600 px-5 py-3 text-sm font-semibold text-white hover:bg-blue-700"
          >
            View Plans
          </a>
          <Link
            href="/privacy"
            className="rounded-lg border border-slate-300 px-5 py-3 text-sm font-semibold text-slate-800 hover:bg-slate-50"
          >
            Read Privacy Policy
          </Link>
        </div>
      </section>

      <section id="features" className="border-t border-slate-200 bg-slate-50 py-16">
        <div className="mx-auto grid max-w-6xl gap-6 px-6 md:grid-cols-3">
          <div className="rounded-xl border border-slate-200 bg-white p-6">
            <h2 className="font-semibold text-slate-900">Household Wallet Sync</h2>
            <p className="mt-2 text-sm text-slate-600">
              Separate personal and shared balances with creator attribution and an
              offline queue that syncs when connectivity returns.
            </p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white p-6">
            <h2 className="font-semibold text-slate-900">M-Pesa & Bank Prompts</h2>
            <p className="mt-2 text-sm text-slate-600">
              Turn incoming transaction alerts into categorized records with user
              confirmation before saving.
            </p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white p-6">
            <h2 className="font-semibold text-slate-900">Backups & Security</h2>
            <p className="mt-2 text-sm text-slate-600">
              Export CSV/JSON snapshots, back up to Google Drive when enabled, and
              protect access with passcode or biometric lock.
            </p>
          </div>
        </div>
      </section>

      <section id="pricing" className="mx-auto max-w-6xl px-6 py-16">
        <h2 className="text-2xl font-bold">Plans (Google Play)</h2>
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {PLANS.map((plan) => (
            <div
              key={plan.name}
              className="flex flex-col rounded-xl border border-slate-200 p-6"
            >
              <h3 className="text-lg font-bold">{plan.name}</h3>
              <p className="mt-1 text-2xl font-extrabold text-blue-700">
                {plan.price}
              </p>
              <p className="text-xs text-slate-500">{plan.note}</p>
              <ul className="mt-4 space-y-2 text-sm text-slate-700">
                {plan.features.map((item) => (
                  <li key={item}>• {item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <footer className="border-t border-slate-200 py-8 text-center text-sm text-slate-500">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-6">
          <span>© {new Date().getFullYear()} PesaZetu</span>
          <Link href="/privacy" className="underline hover:text-slate-800">
            Privacy Policy
          </Link>
        </div>
      </footer>
    </main>
  );
}