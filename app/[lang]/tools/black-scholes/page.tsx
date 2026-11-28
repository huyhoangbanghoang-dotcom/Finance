import type { Metadata } from "next";
import BlackScholesApp from "../../../../components/BlackScholesApp";
import ToolArticle from "../../../../components/ToolArticle";
import type { Locale } from "../../../../lib/dictionary";
import { siteText } from "../../../../lib/site";

export function generateStaticParams() {
  return [{ lang: "en" }, { lang: "vi" }];
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  const locale: Locale = lang === "vi" ? "vi" : "en";
  const m = siteText[locale].meta;
  return {
    title: m.bsTitle,
    description: m.bsDesc,
    alternates: {
      canonical: `/${locale}/tools/black-scholes`,
      languages: {
        vi: "/vi/tools/black-scholes",
        en: "/en/tools/black-scholes",
      },
    },
  };
}

export default async function BlackScholesPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  const locale: Locale = lang === "vi" ? "vi" : "en";
  return (
    <>
      <BlackScholesApp lang={locale} />
      <ToolArticle lang={locale} />
    </>
  );
}
