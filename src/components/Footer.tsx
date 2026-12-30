import Link from "next/link";
import type { CSSProperties } from "react";
import Logo from "./Logo";
import { getContent } from "@/lib/content";
import { profile } from "@/lib/profile";
import { path, ui, type Lang } from "@/lib/ui";

/** The end of the line: a map of the site, with the dot parked at the last stop. */
export default function Footer({ lang }: { lang: Lang }) {
  const t = ui[lang];
  const { systems, sites } = getContent(lang);
  const stops = [
    ...(["about", "systems", "websites", "experience", "skills"] as const).map((id) => ({ id, label: t.nav[id] })),
    { id: "contact", label: t.footer.contact },
  ];

  return (
    <footer className="bg-ink text-white">
      <div className="wrap pt-16 pb-24 md:pt-24 lg:pb-8">
        <div className="flex flex-wrap items-end justify-between gap-x-12 gap-y-6">
          <p dir="ltr" className="footer-brand">
            <Logo />
            Deshavoo
          </p>
          <p className="max-w-[34ch] text-xl text-sky">{t.footer.line}</p>
        </div>

        <nav aria-label={t.footer.map} className="stops stops-links mt-14" style={{ "--n": 6 } as CSSProperties}>
          <ul>
            {stops.map((s) => (
              <li key={s.id}>
                <Link href={`${path(lang)}#${s.id}`}>{s.label}</Link>
              </li>
            ))}
          </ul>
          <span className="stops-dot" aria-hidden="true" />
        </nav>

        <div className="mt-16 grid gap-x-12 gap-y-12 md:grid-cols-[5fr_4fr_3fr]">
          <div>
            <h2 className="text-xl font-extrabold">{t.nav.systems}</h2>
            <ul className="footer-list">
              {systems.map((s) => (
                <li key={s.slug}><Link href={path(lang, `/work/${s.slug}`)}>{s.name}</Link></li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="text-xl font-extrabold">{t.footer.live}</h2>
            <ul className="footer-list">
              {sites.slice(0, 6).map((s) => (
                <li key={s.id}><a href={s.url} target="_blank" rel="noopener">{s.name}</a></li>
              ))}
              <li><Link href={`${path(lang)}#websites`} className="font-bold">{t.footer.allSites}</Link></li>
            </ul>
          </div>
          <div>
            <h2 className="text-xl font-extrabold">{t.footer.more}</h2>
            <ul className="footer-list">
              <li><a href={profile.linkedin} target="_blank" rel="me noopener">LinkedIn</a></li>
              <li><a href={profile.github} target="_blank" rel="me noopener">GitHub</a></li>
              <li><a href={profile.cv} download>{t.cvPdf}</a></li>
            </ul>
          </div>
        </div>

        <div className="mt-16 flex flex-wrap items-center justify-between gap-4 border-t border-white/20 pt-6 text-sky">
          <p>© {new Date().getFullYear()} {t.name}. {t.place}.</p>
          <a href="#top" className="chip inline-flex items-center text-white">{t.footer.top}</a>
        </div>
      </div>
    </footer>
  );
}
