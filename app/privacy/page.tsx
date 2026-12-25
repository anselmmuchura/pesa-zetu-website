import Link from "next/link";

export default function PrivacyPage() {
  return (
    <main className="mx-auto max-w-4xl px-6 py-14 text-slate-800">
      <Link href="/" className="text-sm font-medium text-blue-700 hover:underline">
        ← Back to PesaZetu Home
      </Link>

      <h1 className="mt-4 text-3xl font-extrabold text-slate-900">
        PesaZetu Privacy Policy
      </h1>
      <p className="mt-2 text-sm text-slate-500">
        Effective Date: December 25, 2026 • App Name: PesaZetu
      </p>

      <section className="mt-8 space-y-4 text-sm leading-6">
        <h2 className="text-lg font-bold text-slate-900">1. Overview</h2>
        <p>
          PesaZetu (“we”, “our”, or “the app”)
          is a personal and household money management application. This policy
          explains what data PesaZetu accesses, stores locally, syncs to the
          cloud, and shares when you use optional features.
        </p>

        <h2 className="text-lg font-bold text-slate-900">2. Data We Collect & Process</h2>
        <ul className="list-disc space-y-2 pl-5">
          <li>
            <strong>Account & Household Profile:</strong> Name, email address,
            household identifier, and currency/display preferences used for
            authentication and spouse/shared wallet attribution.
          </li>
          <li>
            <strong>Financial Records:</strong> Wallets, categories, transactions,
            budgets, savings targets, debts, assets, notes, and optional receipt
            references you enter.
          </li>
          <li>
            <strong>SMS Transaction Prompts (Optional):</strong> On supported Android
            builds where enabled by you, PesaZetu parses M-Pesa or bank alert
            messages to pre-fill transaction drafts locally; you control whether
            records are saved.
          </li>
          <li>
            <strong>Google Account & Drive Backup Data:</strong> If you sign in
            with Google or enable Google Drive snapshots, access is limited to
            authentication and backup files you authorize.
          </li>
        </ul>

        <h2 className="text-lg font-bold text-slate-900">3. How Data Is Stored & Synced</h2>
        <p>
          PesaZetu uses an offline-first local cache on your device alongside
          cloud database storage (Supabase) for authenticated household sync.
          Passcodes are stored in platform secure storage, and biometric unlock
          is handled by your device OS.
        </p>

        <h2 className="text-lg font-bold text-slate-900">4. Payments & Ads</h2>
        <p>
          Paid tiers (Household Pro and Micro-Biz) are one-time purchases
          processed by Google Play; PesaZetu does not store payment card numbers.
          The Personal Free Plan may display ads.
        </p>

        <h2 className="text-lg font-bold text-slate-900">5. Data Sharing, Retention & Deletion</h2>
        <p>
          We do not sell personal financial data. Household records are shared
          only with members of your linked household workspace. You may export
          CSV/JSON data or request account and cloud data deletion by contacting{" "}
          <a
            href="mailto:support@pesazetu.app"
            className="text-blue-700 underline"
          >
            support@pesazetu.app
          </a>
          .
        </p>
      </section>
    </main>
  );
}