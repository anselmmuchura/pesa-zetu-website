import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "PesaZetu — Personal & Household Money Manager",
  description:
    "PesaZetu is a personal and household money manager with My, Spouse, and Shared wallets, budgets, savings targets, debts, assets, M-Pesa/bank SMS prompts, and offline-first sync.",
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