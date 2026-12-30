import type { Viewport } from "next";
import { Alexandria } from "next/font/google";
import Shell from "@/components/Shell";
import { overpass } from "@/lib/fonts";
import { siteMetadata } from "@/lib/seo";
import "../globals.css";

const alexandria = Alexandria({ subsets: ["arabic"], variable: "--font-arabic", display: "swap" });

export const metadata = siteMetadata("ar");
export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f3f5fb" },
    { media: "(prefers-color-scheme: dark)", color: "#0a1338" },
  ],
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <Shell lang="ar" fonts={`${overpass.variable} ${alexandria.variable}`}>
      {children}
    </Shell>
  );
}
