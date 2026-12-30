import type { Metadata } from "next";
import { siteUrl } from "@/lib/profile";
import "./globals.css";

export const metadata: Metadata = { metadataBase: new URL(siteUrl), title: "Page not found | الصفحة غير موجودة" };

// Unknown addresses have no language, so this page speaks both.
export default function NotFound() {
  return (
    <html lang="en">
      <body>
        <main className="wrap grid gap-16 py-28 md:grid-cols-2">
          <section>
            <h1 className="heading">This line ends here</h1>
            <p className="mt-5 text-xl text-muted">The page you asked for doesn&apos;t exist, or it moved.</p>
            {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
            <a href="/" className="link mt-6 inline-block text-xl font-bold text-accent">
              Go to the home page
            </a>
          </section>
          <section lang="ar" dir="rtl">
            <h2 className="heading">الخط ينتهي هنا</h2>
            <p className="mt-5 text-xl text-muted">الصفحة التي طلبتها غير موجودة أو نُقلت.</p>
            <a href="/ar" className="link mt-6 inline-block text-xl font-bold text-accent">
              إلى الصفحة الرئيسية
            </a>
          </section>
        </main>
      </body>
    </html>
  );
}
