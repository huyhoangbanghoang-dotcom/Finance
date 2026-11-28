import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "FinanceStochastic — Black-Scholes Option Pricing & Greeks Calculator",
  description:
    "Interactive Generalized Black-Scholes-Merton option pricing calculator, Greeks sensitivity analysis, and Implied Volatility solver in English and Vietnamese.",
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
