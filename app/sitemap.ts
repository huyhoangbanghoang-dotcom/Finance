import type { MetadataRoute } from "next";

export const dynamic = "force-static";

const BASE_URL = "https://finance.financestochastic.workers.dev";
const LOCALES = ["vi", "en"];
// Mỗi trang mới (công cụ, bài viết) thêm đường dẫn vào đây.
const PATHS = ["", "/tools/black-scholes"];

export default function sitemap(): MetadataRoute.Sitemap {
  return LOCALES.flatMap((locale) =>
    PATHS.map((path) => ({
      url: `${BASE_URL}/${locale}${path}`,
      lastModified: new Date(),
    }))
  );
}
