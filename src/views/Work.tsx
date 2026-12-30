import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Contact from "@/components/Contact";
import List from "@/components/List";
import RouteMap from "@/components/RouteMap";
import ScrollLine from "@/components/ScrollLine";
import SiteGallery from "@/components/SiteGallery";
import { getContent } from "@/lib/content";
import { siteUrl } from "@/lib/profile";
import { alternates } from "@/lib/seo";
import { path, ui, type Lang } from "@/lib/ui";

type Props = { lang: Lang; slug: string };

export function workMetadata({ lang, slug }: Props): Metadata {
  const system = getContent(lang).systems.find((s) => s.slug === slug);
  if (!system) return {};
  const to = `/work/${slug}`;
  return {
    title: system.name,
    description: system.description,
    alternates: alternates(lang, to),
    openGraph: {
      type: "article",
      siteName: ui[lang].name,
      locale: lang === "ar" ? "ar_EG" : "en_US",
      url: path(lang, to),
      title: system.name,
      description: system.description,
    },
  };
}

export default function Work({ lang, slug }: Props) {
  const t = ui[lang];
  const rtl = lang === "ar";
  const { systems, sites } = getContent(lang);
  const system = systems.find((s) => s.slug === slug);
  if (!system) notFound();
  const next = systems[(systems.indexOf(system) + 1) % systems.length];

  const shown = sites.filter((s) => system.sites?.includes(s.id));

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CreativeWork",
        inLanguage: lang,
        name: system.name,
        description: system.description,
        url: siteUrl + path(lang, `/work/${slug}`),
        keywords: system.stack.join(", "),
        creator: { "@type": "Person", name: t.name, url: siteUrl },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: t.name, item: siteUrl + path(lang) },
          { "@type": "ListItem", position: 2, name: system.name, item: siteUrl + path(lang, `/work/${slug}`) },
        ],
      },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <section className="on-brand bg-stage">
        <div className="wrap pt-8 pb-16">
          <Link href={`${path(lang)}#systems`} className="link">
            {t.allSystems}
          </Link>
          <h1 className="title mt-6 max-w-[20ch]">
            {system.name}
          </h1>
          <p className="mt-6 max-w-[62ch] text-xl leading-normal text-soft">{system.short}</p>
          <p className="mt-3 text-lg font-bold">{system.context}</p>
          <div className="mt-12">
            <RouteMap stops={system.stops.map((s) => s.name)} label={t.route} rtl={rtl} big />
          </div>
        </div>
      </section>

      <section className="wrap grid gap-12 py-20 md:py-28 lg:grid-cols-[5fr_7fr] lg:gap-16">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <h2 className="heading">{system.steps}</h2>
        </div>
        <ScrollLine
          items={system.stops.map((s) => ({
            key: s.name,
            content: (
              <>
                <h3 className="text-2xl leading-tight font-extrabold tracking-tight">{s.name}</h3>
                <p className="mt-2 max-w-[52ch] text-lg text-muted">{s.note}</p>
              </>
            ),
          }))}
        />
      </section>

      {system.screens && shown.length === 0 && (
        <section className="wrap pb-20 md:pb-28">
          <h2 className="heading">{t.inside}</h2>
          <figure className="mt-10">
            <SiteGallery name={system.name} images={system.screens.images} t={t.gallery} tall />
            <figcaption className="mt-4 text-lg text-muted">{system.screens.caption}</figcaption>
          </figure>
        </section>
      )}

      {shown.length > 0 && (
        <section className="wrap pb-20 md:pb-28">
          <h2 className="heading">{t.live}</h2>
          <div className="mt-10 grid gap-10 md:grid-cols-2">
            {shown.map((s) => (
              <div key={s.id}>
                <SiteGallery name={s.name} images={s.images} t={t.gallery} />
                <a href={s.url} target="_blank" rel="noopener" className="link mt-4 inline-block text-xl font-bold text-accent">
                  {t.visitName} {s.name}
                </a>
              </div>
            ))}
          </div>
        </section>
      )}

      <section className="bg-surface">
        <div className="wrap grid gap-14 py-20 md:py-24 lg:grid-cols-[7fr_5fr] lg:gap-20">
          <div>
            <h2 className="text-3xl font-extrabold tracking-tight">{t.whatItDoes}</h2>
            <ul className="mt-6">
              {system.highlights.map((h) => (
                <li key={h} className="max-w-[64ch] border-t-2 border-line py-4 text-lg">
                  {h}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="text-3xl font-extrabold tracking-tight">{t.builtWith.replace(":", "")}</h2>
            <p className="mt-6 text-lg text-muted"><List items={system.stack} comma={t.comma} /></p>
            <h2 className="mt-14 text-3xl font-extrabold tracking-tight">{t.nextSystem}</h2>
            <Link href={path(lang, `/work/${next.slug}`)} className="link mt-4 inline-block text-xl font-bold text-accent">
              {next.name}
            </Link>
          </div>
        </div>
      </section>

      <Contact t={t} />
    </>
  );
}
