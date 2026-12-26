import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Terms of Use — PesaZetu",
  description:
    "Terms of Use for PesaZetu covering the Personal Free Plan, one-time Google Play unlocks, household sync, and SMS prompts.",
};

export default function TermsOfUsePage() {
  return (
    <main className="min-h-screen bg-slate-50 text-slate-900">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
          <Link href="/" className="text-xl font-bold text-blue-700">
            PesaZetu
          </Link>
          <div className="flex gap-6 text-sm font-medium text-slate-700">
            <Link href="/privacy" className="hover:text-blue-700">
              Privacy Policy
            </Link>
          </div>
        </div>
      </header>

      <article className="mx-auto max-w-4xl px-6 py-14">
        <Link href="/" className="text-sm font-medium text-blue-700 hover:underline">
          ← Back to PesaZetu Home
        </Link>
        <h1 className="mt-4 text-3xl font-extrabold text-slate-900">PesaZetu Terms of Use</h1>
        <p className="mt-2 text-sm text-slate-500">
          Effective Date: December 26, 2026 • Website: https://www.pesazetu.app/
        </p>

        <div className="mt-8 space-y-6 rounded-2xl border border-slate-200 bg-white p-8 text-sm leading-7 text-slate-700">
          <section>
            <h2 className="text-lg font-bold text-slate-900">1. Acceptance & Service</h2>
            <p className="mt-2">
              By using PesaZetu, you agree to these Terms. PesaZetu is a recordkeeping,
              budgeting, and household coordination tool—not licensed financial, tax,
              or legal advice.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-slate-900">2. Plans & One-Time Purchases</h2>
            <ul className="mt-2 list-disc space-y-2 pl-5">
              <li>
                <strong>Personal Free Plan:</strong> Free with ads; includes personal
                wallets, CSV export, passcode lock, filters, calendar, insights,
                budgets, savings targets, debt reminders, and 1 recurring rule.
              </li>
              <li>
                <strong>Household Pro (Ksh 2,999):</strong> One-time Google Play
                purchase adding no ads, unlimited recurring transactions, SMS
                prompt parsing, biometric unlock, household sync, assets, and
                automated Google Drive/JSON snapshots.
              </li>
              <li>
                <strong>Micro-Biz (Ksh 3,999):</strong> One-time Google Play purchase
                adding work vs. family separation, multi-wallet reconciliation &
                search, and priority Kenya support.
              </li>
            </ul>
          </section>

          <section>
            <h2 className="text-lg font-bold text-slate-900">3. Sync, Backups & SMS Drafts</h2>
            <p className="mt-2">
              Always verify balances directly with M-Pesa or your bank. Maintain
              periodic CSV/JSON exports or Google Drive snapshots.
            </p>
          </section>
        </div>
      </article>

      <footer className="border-t border-slate-200 bg-white py-8 text-sm text-slate-600">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-6">
          <span>© 2026 PesaZetu</span>
          <Link href="/privacy" className="hover:text-slate-900">
            Privacy Policy
          </Link>
        </div>
      </footer>
    </main>
  );
}