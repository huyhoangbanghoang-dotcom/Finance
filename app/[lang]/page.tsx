import BlackScholesApp from "../../components/BlackScholesApp";
import { Locale } from "../../lib/dictionary";

export function generateStaticParams() {
  return [{ lang: "en" }, { lang: "vi" }];
}

export default async function LocalizedPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  const locale: Locale = lang === "vi" ? "vi" : "en";
  return <BlackScholesApp lang={locale} />;
}
