import type { Metadata } from "next";
import HomePage from "../components/HomePage";
import SiteHeader from "../components/SiteHeader";
import SiteFooter from "../components/SiteFooter";
import { siteText } from "../lib/site";

// Trang gốc "/" hiển thị bản tiếng Việt, canonical trỏ về /vi để không bị trùng nội dung.
export const metadata: Metadata = {
  title: siteText.vi.meta.homeTitle,
  description: siteText.vi.meta.homeDesc,
  alternates: { canonical: "/vi" },
};

export default function RootPage() {
  return (
    <>
      <SiteHeader lang="vi" />
      <HomePage lang="vi" />
      <SiteFooter lang="vi" />
    </>
  );
}
