import type { Metadata } from "next";
import HomePage from "../../components/HomePage";
import type { Locale } from "../../lib/dictionary";
import { siteText } from "../../lib/site";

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
    title: m.homeTitle,
    description: m.homeDesc,
    alternates: {
      canonical: `/${locale}`,
      languages: { vi: "/vi", en: "/en" },
    },
  };
}

export default async function LocalizedHome({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  const locale: Locale = lang === "vi" ? "vi" : "en";
  return <HomePage lang={locale} />;
}
