import type { MetadataRoute } from "next";
import { projectHref, projectsWithPages, siteUrl } from "@/content";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/kov", "/hobby", ...projectsWithPages("en").map((p) => projectHref("en", p.slug).slice("/en".length))];
  return pages.flatMap((path) =>
    (["pt", "en"] as const).map((lang) => ({
      url: `${siteUrl}/${lang}${path}`,
      changeFrequency: "monthly" as const,
      priority: path === "" ? 1 : 0.7,
      alternates: { languages: { "pt-BR": `${siteUrl}/pt${path}`, en: `${siteUrl}/en${path}` } },
    })),
  );
}
