import type { Locale } from "../lib/dictionary";
import { bsArticle } from "../lib/article";

export default function ToolArticle({ lang }: { lang: Locale }) {
  const a = bsArticle[lang];
  return (
    <article className="mx-auto max-w-3xl px-4 pb-8 pt-4 sm:px-6">
      <h2 className="text-2xl font-bold tracking-tight text-slate-900">
        {a.title}
      </h2>

      {a.sections.map((s) => (
        <section key={s.h} className="mt-8">
          <h3 className="text-lg font-semibold text-slate-900">{s.h}</h3>
          {s.p.map((para) => (
            <p key={para} className="mt-2 leading-relaxed text-slate-700">
              {para}
            </p>
          ))}
          {"code" in s && s.code && (
            <pre className="mt-3 overflow-x-auto rounded-lg bg-slate-900 p-4 text-xs leading-relaxed text-slate-100 sm:text-sm">
              {s.code.join("\n")}
            </pre>
          )}
          {"after" in s && s.after && (
            <p className="mt-3 leading-relaxed text-slate-700">{s.after}</p>
          )}
        </section>
      ))}

      <section className="mt-10">
        <h3 className="text-lg font-semibold text-slate-900">{a.faqTitle}</h3>
        <dl className="mt-3 divide-y divide-slate-200 rounded-xl border border-slate-200 bg-white">
          {a.faq.map((f) => (
            <div key={f.q} className="p-4">
              <dt className="font-medium text-slate-900">{f.q}</dt>
              <dd className="mt-1 text-sm leading-relaxed text-slate-600">
                {f.a}
              </dd>
            </div>
          ))}
        </dl>
      </section>
    </article>
  );
}
