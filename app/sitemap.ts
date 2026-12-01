import type { MetadataRoute } from "next";
import { routing } from "../i18n/routing";
import { localizedAlternates } from "./seo";

export default function sitemap(): MetadataRoute.Sitemap {
  return routing.locales.map((locale) => {
    const { canonical, languages } = localizedAlternates(locale);
    return { url: canonical, alternates: { languages } };
  });
}
