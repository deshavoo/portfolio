"use client";

import Link from "next/link";
import { useRef } from "react";
import { path, type Lang, type Ui } from "@/lib/ui";
import LangSwitch from "./LangSwitch";
import Logo from "./Logo";
import ThemeToggle from "./ThemeToggle";

type Props = {
  lang: Lang;
  t: Pick<Ui, "home" | "mainNav" | "menu" | "openMenu" | "theme" | "language" | "nav" | "contactMe">;
};

export default function Header({ lang, t }: Props) {
  const links = (["about", "systems", "websites", "experience", "skills"] as const).map((id) => ({
    href: `${path(lang)}#${id}`,
    label: t.nav[id],
  }));
  const contact = `${path(lang)}#contact`;
  const menu = useRef<HTMLDivElement>(null);

  return (
    <header className="sticky top-0 z-40 bg-stage">
      <div className="wrap flex h-18 items-center justify-between gap-6">
        <Link href={path(lang)} className="flex items-center gap-3 text-xl font-extrabold" aria-label={t.home}>
          <Logo />
          <span className="max-[359px]:hidden">Deshavoo</span>
        </Link>
        <nav aria-label={t.mainNav} className="hidden items-center gap-8 lg:flex">
          {links.map((l) => (
            <Link key={l.href} href={l.href} className="nav-link">
              {l.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-2 lg:hidden">
            <LangSwitch lang={lang} label={t.language} compact />
            <ThemeToggle label={t.theme} />
          </div>
          <Link href={contact} className="button button-fill hidden sm:inline-flex">
            {t.contactMe}
          </Link>
          <button type="button" popoverTarget="menu" className="icon-button lg:hidden" aria-label={t.openMenu}>
            <svg viewBox="0 0 24 24" width="24" height="24" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" aria-hidden="true">
              <path d="M4 8h16M4 16h16" />
            </svg>
          </button>
        </div>
      </div>
      <div id="menu" ref={menu} popover="auto" className="menu">
        <nav aria-label={t.menu} className="flex flex-col">
          {[...links, { href: contact, label: t.contactMe }].map((l) => (
            <Link key={l.href} href={l.href} onClick={() => menu.current?.hidePopover()} className="py-3 text-2xl font-bold">
              {l.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
