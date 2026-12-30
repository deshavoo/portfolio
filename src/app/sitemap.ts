import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/profile";
import { systems } from "@/lib/systems";
import { langs, path } from "@/lib/ui";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", ...systems.map((s) => `/work/${s.slug}`)];
  return pages.flatMap((page) => {
    const languages = Object.fromEntries(langs.map((l) => [l, siteUrl + path(l, page)]));
    return langs.map((l) => ({ url: languages[l], alternates: { languages } }));
  });
}
