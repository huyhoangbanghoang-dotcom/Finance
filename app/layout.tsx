import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://finance.financestochastic.workers.dev"),
  title: {
    default: "FinanceStochastic — Quant Finance Tools",
    template: "%s | FinanceStochastic",
  },
  description:
    "Free quantitative finance tools in English and Vietnamese: Black-Scholes option calculator, Greeks, implied volatility.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="light">
      <body className="bg-slate-50 text-slate-900 antialiased">{children}</body>
    </html>
  );
}
