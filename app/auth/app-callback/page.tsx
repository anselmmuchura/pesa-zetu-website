"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

const APP_SCHEME_URL = "com.pesazetu.pesazetu://login-callback";

export default function AppCallbackPage() {
  const [hash, setHash] = useState("");

  useEffect(() => {
    const currentHash = window.location.hash || "";
    setHash(currentHash);
  }, []);

  const targetHref = `${APP_SCHEME_URL}${hash}`;

  return (
    <main className="mx-auto flex min-h-screen max-w-xl flex-col justify-center px-6 py-16 text-slate-900">
      <p className="text-xs font-semibold uppercase tracking-wide text-orange-600">
        PesaZetu Sign-In Handoff
      </p>
      <h1 className="mt-2 text-3xl font-extrabold">Return to PesaZetu</h1>
      <p className="mt-3 text-sm text-slate-600">
        Authentication callback received on pesazetu.app. Use the button below
        to return to the PesaZetu app if it did not reopen automatically.
      </p>
      <div className="mt-6 flex flex-wrap gap-3">
        <a
          href={targetHref}
          className="rounded-lg bg-blue-600 px-5 py-3 text-sm font-semibold text-white hover:bg-blue-700"
        >
          Open PesaZetu App
        </a>
        <Link
          href="/"
          className="rounded-lg border border-slate-300 px-5 py-3 text-sm font-semibold text-slate-800 hover:bg-slate-50"
        >
          Back to Home
        </Link>
      </div>
    </main>
  );
}