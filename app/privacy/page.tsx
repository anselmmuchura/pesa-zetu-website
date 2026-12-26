import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Privacy Policy — PesaZetu",
  description:
    "Privacy Policy for PesaZetu covering data collection, Supabase sync, SMS transaction prompts, Google Drive backups, and deletion requests.",
};

export default function PrivacyPage() {
  return (
    <main className="min-h-screen bg-slate-50 text-slate-900">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
          <Link href="/" className="text-xl font-bold text-blue-700">
            PesaZetu
          </Link>
          <div className="flex gap-6 text-sm font-medium text-slate-700">
            <Link href="/terms-of-use" className="hover:text-blue-700">
              Terms of Use
            </Link>
          </div>
        </div>
      </header>

      <article className="mx-auto max-w-4xl px-6 py-14">
        <Link href="/" className="text-sm font-medium text-blue-700 hover:underline">
          ← Back to PesaZetu Home
        </Link>
        <h1 className="mt-4 text-3xl font-extrabold text-slate-900">PesaZetu Privacy Policy</h1>
        <p className="mt-2 text-sm text-slate-500">
          Effective Date: December 26, 2026 • App Name: PesaZetu
        </p>

        <div className="mt-8 space-y-6 rounded-2xl border border-slate-200 bg-white p-8 text-sm leading-7 text-slate-700">
          <section>
            <h2 className="text-lg font-bold text-slate-900">1. Overview</h2>
            <p className="mt-2">
              PesaZetu is a personal, household, and micro-business money management
              application. This policy describes what data is accessed, stored on
              device, synced to cloud storage, or shared inside a household.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-slate-900">2. Information We Process</h2>
            <ul className="mt-2 list-disc space-y-2 pl-5">
              <li>
                <strong>Account & Attribution Data:</strong> Name, email, household
                ID, and display preferences for authentication and wallet attribution.
              </li>
              <li>
                <strong>Financial Records:</strong> Wallets, categories, transactions,
                budgets, savings goals, debts, assets, and optional receipts.
              </li>
              <li>
                <strong>SMS Transaction Prompts (Optional):</strong> On Android builds
                where enabled by you, PesaZetu parses M-Pesa or bank alert SMS
                messages to create confirmation drafts locally.
              </li>
              <li>
                <strong>Google Sign-In & Drive Snapshots:</strong> When authorized,
                used strictly for authentication and user-initiated backup snapshots.
              </li>
            </ul>
          </section>

          <section>
            <h2 className="text-lg font-bold text-slate-900">3. Storage, Sync & Security</h2>
            <p className="mt-2">
              Records are cached locally for offline-first use and synced with
              Supabase for authenticated household workspaces. Passcodes use secure
              device storage, and biometric unlock uses platform APIs.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-slate-900">4. Payments, Ads & Deletion</h2>
            <p className="mt-2">
              One-time upgrades (Household Pro at Ksh 2,999 and Micro-Biz at Ksh 3,999)
              are processed by Google Play. The Personal Free Plan may display ads.
              You can export CSV/JSON records or request data deletion at{" "}
              <a href="mailto:support@pesazetu.app" className="text-blue-700 underline">
                support@pesazetu.app
              </a>
              .
            </p>
          </section>
        </div>
      </article>

      <footer className="border-t border-slate-200 bg-white py-8 text-sm text-slate-600">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-6">
          <span>© 2026 PesaZetu</span>
          <Link href="/terms-of-use" className="hover:text-slate-900">
            Terms of Use
          </Link>
        </div>
      </footer>
    </main>
  );
}