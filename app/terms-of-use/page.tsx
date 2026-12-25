import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Terms of Use — PesaZetu",
  description:
    "Terms of Use for PesaZetu, covering the Personal Free Plan, one-time Google Play purchases, household wallet sync, SMS prompts, and backups.",
};

export default function TermsPage() {
  return (
    <main className="min-h-screen bg-slate-50 text-slate-900">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
          <Link
            href="/"
            className="text-xl font-bold tracking-tight text-blue-700"
          >
            PesaZetu
          </Link>
          <nav className="flex items-center gap-6 text-sm font-medium text-slate-700">
            <Link href="/#purpose" className="hover:text-blue-700">
              Purpose
            </Link>
            <Link href="/#pricing" className="hover:text-blue-700">
              Pricing
            </Link>
            <Link href="/privacy" className="hover:text-blue-700">
              Privacy Policy
            </Link>
          </nav>
        </div>
      </header>

      <article className="mx-auto max-w-4xl px-6 py-14">
        <Link
          href="/"
          className="text-sm font-medium text-blue-700 hover:underline"
        >
          ← Back to PesaZetu Home
        </Link>

        <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
          PesaZetu Terms of Use
        </h1>
        <p className="mt-2 text-sm text-slate-500">
          Effective Date: December 25, 2026 • App Name: PesaZetu • Website:{" "}
          <a
            href="https://pesa-zetu-app-rose.vercel.app/"
            className="text-blue-700 underline"
          >
            pesa-zetu-app-rose.vercel.app
          </a>
        </p>

        <div className="mt-10 space-y-8 rounded-2xl border border-slate-200 bg-white p-8 text-sm leading-7 text-slate-700">
          <section>
            <h2 className="text-lg font-bold text-slate-900">
              1. Acceptance of Terms
            </h2>
            <p className="mt-2">
              By accessing the PesaZetu website or downloading, installing, or
              using the PesaZetu mobile application (“App”), you
              agree to be bound by these Terms of Use. If you do not agree, do
              not use the App or website.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-slate-900">
              2. Description of Service
            </h2>
            <p className="mt-2">
              PesaZetu is a personal, household, and micro-business money
              management application designed for offline-first tracking. Features
              include wallets, categories, recurring transactions, budgets,
              savings targets, debts, household assets, CSV/JSON exports,
              optional Google Drive backups, and optional M-Pesa/bank SMS
              transaction prompts[cite: 3, 4].
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-slate-900">
              3. Plans, One-Time Purchases & Billing
            </h2>
            <p className="mt-2">
              PesaZetu offers three plans distributed through Google Play:
            </p>
            <ul className="mt-3 list-disc space-y-2 pl-5">
              <li>
                <strong>Personal Free Plan:</strong> Free to use with ads;
                includes unlimited personal wallets and categories, CSV export,
                passcode lock, custom period filters, Calendar View, insights,
                budgets, savings targets, debt reminders, and 1 recurring
                expenditure.
              </li>
              <li>
                <strong>Household Pro (Ksh 2,999 — Pay Once, Unlock Forever):</strong>{" "}
                One-time Google Play purchase adding no ads, unlimited recurring
                transactions, M-Pesa & bank SMS prompt parsing, biometric
                unlock, My/Spouse/Shared Wallet sync with attribution and
                offline queue, household assets management, and automated Google
                Drive / JSON snapshots[cite: 3].
              </li>
              <li>
                <strong>Micro-Biz (Ksh 3,999 — Pay Once, Unlock Forever):</strong>{" "}
                One-time Google Play purchase adding work vs. family account
                separation, multi-wallet reconciliation and search, and priority
                Kenya support.
              </li>
            </ul>
            <p className="mt-3">
              Paid unlocks are one-time purchases rather than recurring
              subscriptions unless explicitly stated otherwise on the Google Play
              listing. Billing, taxes, and refund eligibility are governed by
              Google Play policies.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-slate-900">
              4. Accounts, Passcodes & Household Sharing
            </h2>
            <p className="mt-2">
              You are responsible for maintaining the confidentiality of your
              device passcode, biometric authentication, and sign-in credentials.
              When you link a household workspace, records in shared scopes may
              be visible to authorized members along with creator attribution
             [cite: 3].
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-slate-900">
              5. Offline Sync, Backups & SMS Prompts
            </h2>
            <p className="mt-2">
              PesaZetu stores data locally on your device and queues changes for
              cloud synchronization when connectivity returns[cite: 3]. While we
              strive for reliability, you are responsible for maintaining
              periodic exports (CSV/JSON) or Google Drive snapshots[cite: 3, 4].
              SMS-based transaction prompts are drafting aids only; always verify
              balances and statements directly with M-Pesa or your bank before
              making financial decisions.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-slate-900">
              6. Not Financial, Tax, or Legal Advice
            </h2>
            <p className="mt-2">
              PesaZetu is a recordkeeping and budgeting tool. Nothing in the App
              or website constitutes licensed financial, accounting, tax, or
              legal advice.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-slate-900">
              7. Intellectual Property
            </h2>
            <p className="mt-2">
              All PesaZetu branding, logos, interface designs, and software are
              owned by PesaZetu or its licensors. You retain ownership of the
              financial records and exports you enter into the App.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-slate-900">
              8. Limitation of Liability & Changes
            </h2>
            <p className="mt-2">
              To the maximum extent permitted by applicable law, PesaZetu is
              provided “as is” without warranties of uninterrupted
              operation, and we are not liable for indirect losses, carrier
              delays, or third-party service outages. We may update these Terms
              periodically and will revise the effective date above.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-slate-900">9. Contact</h2>
            <p className="mt-2">
              For support or legal inquiries, contact{" "}
              <a
                href="mailto:support@pesazetu.app"
                className="text-blue-700 underline"
              >
                support@pesazetu.app
              </a>{" "}
              and review our{" "}
              <Link href="/privacy" className="text-blue-700 underline">
                Privacy Policy
              </Link>
              .
            </p>
          </section>
        </div>
      </article>

      <footer className="border-t border-slate-200 bg-white py-8 text-sm text-slate-500">
        <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-4 px-6">
          <span>© {new Date().getFullYear()} PesaZetu</span>
          <div className="flex gap-6">
            <Link href="/privacy" className="hover:text-slate-900">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-slate-900">
              Terms of Use
            </Link>
          </div>
        </div>
      </footer>
    </main>
  )}