import Link from "next/link";
import type { Locale } from "../lib/dictionary";
import { siteText } from "../lib/site";

export default function SiteFooter({ lang }: { lang: Locale }) {
  const t = siteText[lang];
  return (
    <footer className="mt-16 border-t border-slate-200 bg-white">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-10 sm:px-6 md:grid-cols-3">
        <div>
          <p className="font-bold text-slate-900">FinanceStochastic</p>
          <p className="mt-2 text-sm text-slate-600">{t.footer.tagline}</p>
        </div>
        <div>
          <p className="text-sm font-semibold text-slate-900">{t.footer.tools}</p>
          <ul className="mt-2 space-y-1.5 text-sm text-slate-600">
            <li>
              <Link
                href={`/${lang}/tools/black-scholes`}
                className="hover:text-slate-900"
              >
                {t.navTool}
              </Link>
            </li>
          </ul>
        </div>
        <p className="text-xs leading-relaxed text-slate-500">
          {t.footer.disclaimer}
        </p>
      </div>
      <div className="border-t border-slate-100 py-4 text-center text-xs text-slate-400">
        © {new Date().getFullYear()} FinanceStochastic
      </div>
    </footer>
  );
}
