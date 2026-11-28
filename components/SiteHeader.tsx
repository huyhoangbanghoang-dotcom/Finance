"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { Locale } from "../lib/dictionary";
import { siteText } from "../lib/site";

export default function SiteHeader({ lang }: { lang: Locale }) {
  const t = siteText[lang];
  const pathname = usePathname() || "/";

  // Giữ nguyên trang hiện tại khi đổi ngôn ngữ: /vi/tools/x -> /en/tools/x
  const rest = pathname.replace(/^\/(vi|en)(?=\/|$)/, "").replace(/\/$/, "");
  const langHref = (target: Locale) => `/${target}${rest}`;

  return (
    <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6">
        <Link href={`/${lang}`} className="flex items-center gap-3">
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-slate-900 font-mono text-sm font-bold text-white">
            ∫dW
          </span>
          <span className="font-bold tracking-tight text-slate-900">
            FinanceStochastic
          </span>
        </Link>

        <nav className="flex items-center gap-4 text-sm font-medium text-slate-600">
          <Link
            href={`/${lang}/tools/black-scholes`}
            className="hidden hover:text-slate-900 sm:block"
          >
            {t.navTool}
          </Link>
          <div className="flex items-center gap-1 rounded-lg border border-slate-200 bg-slate-100 p-1 text-xs font-semibold">
            {(["en", "vi"] as const).map((l) => (
              <Link
                key={l}
                href={langHref(l)}
                className={`rounded-md px-3 py-1.5 transition ${
                  lang === l
                    ? "bg-white text-slate-900 shadow-xs"
                    : "text-slate-600 hover:text-slate-900"
                }`}
              >
                {l.toUpperCase()}
              </Link>
            ))}
          </div>
        </nav>
      </div>
    </header>
  );
}
