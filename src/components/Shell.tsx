import type { ReactNode } from "react";
import { ui, type Lang } from "@/lib/ui";
import Footer from "./Footer";
import Header from "./Header";
import LangSwitch from "./LangSwitch";
import WhatsApp from "./WhatsApp";
import ThemeToggle from "./ThemeToggle";

// Runs before first paint, so the saved theme never flashes.
// It also lays out the whole page before a jump to a section, so the jump lands in the right place.
const headScript = `(function(){var t;try{t=localStorage.getItem("portfolio-theme")}catch(e){}
if(t!=="dark"&&t!=="light")t=matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light";
var d=document.documentElement;d.dataset.theme=t;function all(){d.dataset.full=""}if(location.hash)all();
addEventListener("click",function(e){var a=e.target.closest&&e.target.closest("a[href*='#']");if(a)all()},true)})()`;

export default function Shell({ lang, fonts, children }: { lang: Lang; fonts: string; children: ReactNode }) {
  const t = ui[lang];
  const { home, mainNav, menu, openMenu, theme, language, nav, contactMe } = t;

  return (
    <html
      lang={lang}
      dir={lang === "ar" ? "rtl" : "ltr"}
      className={fonts}
      data-scroll-behavior="smooth"
      suppressHydrationWarning
    >
      {/* eslint-disable-next-line @next/next/no-head-element */}
      <head>
        <script dangerouslySetInnerHTML={{ __html: headScript }} />
      </head>
      <body id="top">
        <a href="#main" className="button button-fill fixed start-2 top-2 z-50 -translate-y-20 focus:translate-y-0">
          {t.skip}
        </a>
        <Header lang={lang} t={{ home, mainNav, menu, openMenu, theme, language, nav, contactMe }} />
        <div className="side-tools">
          <LangSwitch lang={lang} label={t.language} />
          <ThemeToggle label={t.theme} />
        </div>
        <WhatsApp t={t.whatsapp} />
        <main id="main">{children}</main>
        <Footer lang={lang} />
      </body>
    </html>
  );
}
