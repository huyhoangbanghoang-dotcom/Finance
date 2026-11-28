import Link from "next/link";
import type { Locale } from "../lib/dictionary";
import { siteText } from "../lib/site";

export default function HomePage({ lang }: { lang: Locale }) {
  const t = siteText[lang];
  return (
    <main>
      {/* Hero */}
      <section className="border-b border-slate-200 bg-gradient-to-b from-white to-slate-50">
        <div className="mx-auto max-w-4xl px-4 py-16 text-center sm:px-6 sm:py-24">
          <span className="inline-block rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
            {t.hero.badge}
          </span>
          <h1 className="mt-5 text-3xl font-bold tracking-tight text-slate-900 sm:text-5xl">
            {t.hero.title}
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-base text-slate-600 sm:text-lg">
            {t.hero.sub}
          </p>
          <div className="mt-8">
            <Link
              href={`/${lang}/tools/black-scholes`}
              className="inline-block rounded-xl bg-slate-900 px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-slate-700"
            >
              {t.hero.cta}
            </Link>
            <p className="mt-3 text-xs text-slate-500">{t.hero.ctaNote}</p>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
        <h2 className="text-2xl font-bold tracking-tight text-slate-900">
          {t.featuresTitle}
        </h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {t.features.map((f) => (
            <div
              key={f.title}
              className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs"
            >
              <h3 className="font-semibold text-slate-900">{f.title}</h3>
              <p className="mt-2 text-sm text-slate-600">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Coming next */}
      <section className="mx-auto max-w-7xl px-4 pb-6 sm:px-6">
        <div className="rounded-xl border border-dashed border-slate-300 bg-white p-6">
          <h2 className="text-lg font-bold text-slate-900">{t.soonTitle}</h2>
          <ul className="mt-3 list-disc space-y-1 pl-5 text-sm text-slate-600">
            {t.soon.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ul>
        </div>
      </section>
    </main>
  );
}
