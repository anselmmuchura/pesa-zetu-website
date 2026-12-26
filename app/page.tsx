import Link from "next/link";
import { redirect } from "next/navigation";

interface Plan {
  name: string;
  price: string;
  badge: string;
  cta: string;
  highlighted?: boolean;
  features: string[];
}

const PLANS: Plan[] = [
  {
    name: "Personal Free Plan",
    price: "Free",
    badge: "Google Play • Ad-supported",
    cta: "Get on Google Play",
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
    badge: "One-time Google Play purchase",
    cta: "Pay Once, Unlock Forever",
    highlighted: true,
    features: [
      "Everything in Personal Free Plan, plus No Ads",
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
    badge: "One-time Google Play purchase",
    cta: "Pay Once, Unlock Forever",
    features: [
      "Everything in Personal Free & Household Pro",
      "Work vs. family account separation",
      "Multi-wallet reconciliation & search",
      "Priority Kenya support",
    ],
  },
];

const SCREENS = [
  {
    title: "Transactions & Scopes",
    tag: "My • Spouse • Shared",
    summary:
      "Track income, expenses, and transfers across household wallets with creator attribution and balance privacy toggles.",
  },
  {
    title: "M-Pesa & Bank SMS Prompts",
    tag: "Draft & Confirm",
    summary:
      "Turn incoming M-Pesa and bank alerts into categorized drafts so you stay in control before saving.",
  },
  {
    title: "Calendar & Insights",
    tag: "Filters & Graphs",
    summary:
      "Review daily, weekly, monthly, quarterly, yearly, and custom-range spending alongside budgets and savings targets.",
  },
  {
    title: "Offline Queue & Backups",
    tag: "Supabase + Drive",
    summary:
      "Queue changes offline and sync when connected, backed by CSV/JSON exports and Google Drive snapshots.",
  },
];

export default async function HomePage({
  searchParams,
}: {
  searchParams: Promise<{
    code?: string;
    error?: string;
    error_description?: string;
    auth_error?: string;
    message?: string;
  }>;
}) {
  const params = await searchParams;

  // Guard against Supabase redirects that land on /?code=... instead of /auth/callback
  if (params.code) {
    const qs = new URLSearchParams({ code: params.code });
    if (params.error) qs.set("error", params.error);
    if (params.error_description) {
      qs.set("error_description", params.error_description);
    }
    redirect(`/auth/callback?${qs.toString()}`);
  }

  const authNotice = params.message || (params.auth_error ? "Sign-in could not be completed." : null);

  return (
    <main className="min-h-screen bg-white text-slate-900">
      <header className="sticky top-0 z-20 border-b border-slate-200 bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <Link href="/" className="flex items-center gap-2 text-xl font-extrabold tracking-tight text-blue-700">
            <span className="inline-block h-3 w-3 rounded-full bg-orange-500" />
            PesaZetu
          </Link>
          <nav className="flex items-center gap-6 text-sm font-medium text-slate-700">
            <a href="#purpose" className="hover:text-blue-700">
              Purpose
            </a>
            <a href="#screens" className="hover:text-blue-700">
              Screens
            </a>
            <a href="#pricing" className="hover:text-blue-700">
              Pricing
            </a>
            <Link href="/privacy" className="hover:text-blue-700">
              Privacy
            </Link>
            <Link href="/terms-of-use" className="hover:text-blue-700">
              Terms
            </Link>
          </nav>
        </div>
      </header>

      {authNotice && (
        <div className="border-b border-orange-200 bg-orange-50 px-6 py-3 text-center text-sm text-orange-900">
          {authNotice}
        </div>
      )}

      <section id="purpose" className="mx-auto grid max-w-6xl gap-10 px-6 py-16 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-7">
          <p className="text-xs font-bold uppercase tracking-widest text-orange-600">
            Offline-First • Kenya Household Money Manager
          </p>
          <h1 className="mt-3 text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl">
            PesaZetu
          </h1>
          <p className="mt-4 text-lg leading-8 text-slate-600">
            PesaZetu is a personal, household, and micro-business money manager
            mobile app. Organize My, Spouse, and Shared wallets, track budgets,
            savings targets, debts, and assets, review M-Pesa and bank SMS
            prompts, and sync offline-first with Supabase and Google Drive.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <a
              href="#pricing"
              className="rounded-xl bg-blue-600 px-6 py-3 text-sm font-semibold text-white shadow-sm hover:bg-blue-700"
            >
              Pay Once, Unlock Forever
            </a>
            <a
              href="#screens"
              className="rounded-xl border border-slate-300 px-6 py-3 text-sm font-semibold text-slate-800 hover:bg-slate-50"
            >
              Explore App Screens
            </a>
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="rounded-3xl border border-slate-200 bg-gradient-to-br from-blue-600 via-blue-700 to-slate-900 p-6 text-white shadow-xl">
            <div className="flex items-center justify-between text-xs text-blue-100">
              <span>PesaZetu • Household Overview</span>
              <span className="rounded-full bg-orange-500 px-2.5 py-0.5 font-semibold text-white">
                KES
              </span>
            </div>
            <div className="mt-6 rounded-2xl bg-white/10 p-4 backdrop-blur">
              <p className="text-xs text-blue-100">Combined Household Balance</p>
              <p className="mt-1 text-3xl font-extrabold">Ksh 148,450</p>
              <div className="mt-4 grid grid-cols-3 gap-2 text-xs">
                <div className="rounded-lg bg-white/10 p-2">
                  <p className="text-blue-200">My</p>
                  <p className="mt-0.5 font-semibold">52,100</p>
                </div>
                <div className="rounded-lg bg-white/10 p-2">
                  <p className="text-blue-200">Spouse</p>
                  <p className="mt-0.5 font-semibold">41,350</p>
                </div>
                <div className="rounded-lg bg-white/10 p-2">
                  <p className="text-blue-200">Shared</p>
                  <p className="mt-0.5 font-semibold">55,000</p>
                </div>
              </div>
            </div>
            <p className="mt-4 text-xs text-blue-100">
              Offline queue ready • Attribution enabled • No subscriptions required
            </p>
          </div>
        </div>
      </section>

      <section id="screens" className="border-t border-slate-200 bg-slate-50 py-16">
        <div className="mx-auto max-w-6xl px-6">
          <h2 className="text-2xl font-bold text-slate-900">App Screenshots & Workflows</h2>
          <p className="mt-2 text-sm text-slate-600">
            Designed for students, couples, families, and micro-businesses across Kenya.
          </p>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {SCREENS.map((screen) => (
              <div
                key={screen.title}
                className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
              >
                <span className="inline-block rounded-full bg-orange-50 px-2.5 py-1 text-xs font-semibold text-orange-700">
                  {screen.tag}
                </span>
                <h3 className="mt-3 text-base font-bold text-slate-900">{screen.title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">{screen.summary}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="pricing" className="mx-auto max-w-6xl px-6 py-16">
        <h2 className="text-2xl font-bold text-slate-900">Simple One-Time Google Play Plans</h2>
        <p className="mt-2 text-sm text-slate-600">
          Paid tiers are one-time Google Play purchases—not recurring subscriptions.
        </p>
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {PLANS.map((plan) => (
            <div
              key={plan.name}
              className={`flex flex-col justify-between rounded-2xl border p-6 ${
                plan.highlighted
                  ? "border-blue-600 bg-blue-50/40 ring-1 ring-blue-600"
                  : "border-slate-200 bg-white"
              }`}
            >
              <div>
                <h3 className="text-lg font-bold text-slate-900">{plan.name}</h3>
                <p className="mt-2 text-3xl font-extrabold text-blue-700">{plan.price}</p>
                <p className="mt-1 text-xs font-medium text-slate-500">{plan.badge}</p>
                <ul className="mt-5 space-y-2.5 text-sm text-slate-700">
                  {plan.features.map((item) => (
                    <li key={item}>• {item}</li>
                  ))}
                </ul>
              </div>
              <a
                href="#purpose"
                className={`mt-8 block rounded-xl px-4 py-3 text-center text-sm font-semibold ${
                  plan.highlighted
                    ? "bg-orange-600 text-white hover:bg-orange-700"
                    : "bg-slate-900 text-white hover:bg-slate-800"
                }`}
              >
                {plan.cta}
              </a>
            </div>
          ))}
        </div>
      </section>

      <footer className="border-t border-slate-200 bg-slate-50 py-8 text-sm text-slate-600">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-6">
          <span>© 2026 PesaZetu</span>
          <div className="flex gap-6">
            <Link href="/privacy" className="hover:text-slate-900">
              Privacy Policy
            </Link>
            <Link href="/terms-of-use" className="hover:text-slate-900">
              Terms of Use
            </Link>
          </div>
        </div>
      </footer>
    </main>
  );
}