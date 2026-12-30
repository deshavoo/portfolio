"use client";

import { usePathname } from "next/navigation";
import type { MouseEvent } from "react";
import { langs, path, type Lang } from "@/lib/ui";

const names: Record<Lang, { short: string; full: string }> = {
  ar: { short: "ع", full: "العربية" },
  en: { short: "EN", full: "English" },
};

type Props = { lang: Lang; label: string; compact?: boolean };

/** Opens the same page in the other language, at the section being read. */
export default function LangSwitch({ lang, label, compact }: Props) {
  const page = usePathname().replace(/^\/ar(?=\/|$)/, "").replace(/^\/$/, "");

  const keepPlace = (e: MouseEvent<HTMLAnchorElement>) => {
    const read = [...document.querySelectorAll<HTMLElement>("section[id]")]
      .filter((s) => s.getBoundingClientRect().top < innerHeight / 2)
      .pop();
    if (read) e.currentTarget.hash = read.id;
  };

  const shown = compact ? langs.filter((l) => l !== lang) : [...langs].reverse();

  return (
    <nav aria-label={label}>
      {shown.map((l) => (
        <a
          key={l}
          href={path(l, page)}
          lang={l}
          hrefLang={l}
          aria-label={names[l].full}
          title={names[l].full}
          aria-current={l === lang ? "true" : undefined}
          onClick={keepPlace}
          className={compact ? "icon-button font-bold" : "lang-option"}
        >
          {names[l].short}
        </a>
      ))}
    </nav>
  );
}
