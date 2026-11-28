import SiteHeader from "../../components/SiteHeader";
import SiteFooter from "../../components/SiteFooter";
import type { Locale } from "../../lib/dictionary";

export default async function LangLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  const locale: Locale = lang === "vi" ? "vi" : "en";
  return (
    <>
      <SiteHeader lang={locale} />
      <div className="min-h-[70vh]">{children}</div>
      <SiteFooter lang={locale} />
    </>
  );
}
