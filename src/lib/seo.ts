import type { Metadata } from "next";
import { profile, siteUrl } from "./profile";
import { path, ui, type Lang } from "./ui";

/** Canonical link plus the same page in the other language. */
export const alternates = (lang: Lang, to = ""): Metadata["alternates"] => ({
  canonical: path(lang, to),
  languages: { en: path("en", to), ar: path("ar", to), "x-default": path("en", to) },
});

export const siteMetadata = (lang: Lang): Metadata => ({
  metadataBase: new URL(siteUrl),
  title: { default: ui[lang].metaTitle, template: `%s | ${ui[lang].name}` },
  description: ui[lang].metaDescription,
  authors: [{ name: profile.name, url: siteUrl }],
  alternates: alternates(lang),
  openGraph: {
    type: "website",
    siteName: ui[lang].name,
    locale: lang === "ar" ? "ar_EG" : "en_US",
    url: path(lang),
  },
  twitter: { card: "summary_large_image" },
});
