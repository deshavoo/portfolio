import type { Viewport } from "next";
import Shell from "@/components/Shell";
import { overpass } from "@/lib/fonts";
import { siteMetadata } from "@/lib/seo";
import "../globals.css";

export const metadata = siteMetadata("en");
export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f3f5fb" },
    { media: "(prefers-color-scheme: dark)", color: "#0a1338" },
  ],
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <Shell lang="en" fonts={overpass.variable}>
      {children}
    </Shell>
  );
}
