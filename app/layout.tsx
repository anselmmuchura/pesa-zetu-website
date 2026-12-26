import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "PesaZetu — Personal & Household Money Manager",
  description:
    "PesaZetu is an offline-first personal, household, and micro-business money manager with My, Spouse, and Shared wallets, budgets, savings targets, debts, assets, M-Pesa/bank SMS prompts, and Google Play one-time plans.",
  verification: {
    // Replace with your Google Search Console HTML tag token when verifying pesazetu.app
    google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION || undefined,
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className="bg-slate-50 text-slate-900 antialiased">{children}</body>
    </html>
  );
}