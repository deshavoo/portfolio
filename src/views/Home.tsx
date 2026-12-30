import Image from "next/image";
import Link from "next/link";
import Contact from "@/components/Contact";
import HeroRoute from "@/components/HeroRoute";
import RouteMap from "@/components/RouteMap";
import ScrollLine from "@/components/ScrollLine";
import List from "@/components/List";
import SiteGallery from "@/components/SiteGallery";
import ThemeArt from "@/components/ThemeArt";
import portrait from "@/images/portrait.webp";
import careerDark from "@/images/career-dark.webp";
import careerLight from "@/images/career-light.webp";
import { getContent } from "@/lib/content";
import { profile, siteUrl } from "@/lib/profile";
import { path, ui, type Lang } from "@/lib/ui";

const jsonLd = (lang: Lang) => ({
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  inLanguage: lang,
  url: `${siteUrl}${path(lang)}`,
  mainEntity: {
    "@type": "Person",
    name: ui[lang].name,
    alternateName: [profile.fullName, ui.ar.name, "Deshavoo"],
    url: siteUrl,
    image: siteUrl + portrait.src,
    jobTitle: "Software Engineer, Full-Stack Developer",
    description: ui[lang].metaDescription,
    email: `mailto:${profile.email}`,
    address: { "@type": "PostalAddress", addressLocality: "New Cairo", addressCountry: "EG" },
    worksFor: { "@type": "Organization", name: "A2Z", url: "https://atooz.sa" },
    knowsAbout: ["React", "Next.js", "TypeScript", "Node.js", "NestJS", "PostgreSQL", "Electron", "Cloudflare", "Linux"],
    sameAs: [profile.linkedin, profile.github],
  },
});

export default function Home({ lang }: { lang: Lang }) {
  const t = ui[lang];
  const rtl = lang === "ar";
  const { systems, sites, requests, jobs, skills, certifications } = getContent(lang);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd(lang)) }} />

      <section className="on-brand bg-stage">
        <div className="wrap pt-10 pb-12">
          <div className="grid items-center gap-x-12 gap-y-10 lg:grid-cols-[7fr_4fr]">
            <div>
              <h1>
                <span className="block text-xl leading-normal font-bold text-accent md:text-2xl">{t.name}</span>
                <span className="title mt-3 block max-w-[16ch] rtl:mt-1">
                  {t.h1}
                </span>
              </h1>
              <div className="mt-6 grid gap-6">
                <div>
                  <p className="text-2xl font-bold">
                    {t.title.split(" | ").map((part, i) => (
                      <span key={part} className="block sm:inline">
                        {i > 0 && <span className="max-sm:hidden"> | </span>}
                        {part}
                      </span>
                    ))}
                  </p>
                  <p className="mt-3 max-w-[54ch] text-xl leading-normal text-soft">{t.intro}</p>
                </div>
                <div className="flex flex-wrap gap-3">
                  <Link href="#systems" className="button button-fill">
                    {t.seeWork}
                  </Link>
                  <a href={profile.cv} download className="button button-line">
                    {t.downloadCv}
                  </a>
                </div>
              </div>
            </div>
            <div aria-hidden="true" className="hero-art" />
          </div>
          <div className="mt-10">
            <HeroRoute
              requests={requests}
              lang={lang}
              t={{ sendRequest: t.sendRequest, sendRequestLabel: t.sendRequestLabel, seeHow: t.seeHow, route: t.route }}
            />
          </div>
        </div>
      </section>

      <section id="about" className="bg-surface">
        <div className="wrap grid items-center gap-x-20 gap-y-12 py-20 md:py-28 lg:grid-cols-[4fr_7fr]">
          <Image
            src={portrait}
            alt={t.photo}
            sizes="(min-width: 64rem) 27rem, 80vw"
            placeholder="blur"
            className="portrait"
          />
          <div>
            <h2 className="heading">{t.about.title}</h2>
            <div className="mt-6 grid max-w-[62ch] gap-4 text-lg">
              {t.about.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
            <dl className="mt-10 grid gap-x-10 gap-y-5 sm:grid-cols-2">
              {t.about.facts.map(([k, v]) => (
                <div key={k} className="border-t-2 border-line pt-3">
                  <dt className="text-muted">{k}</dt>
                  <dd className="text-lg font-bold">{v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      <section id="systems" className="defer-page wrap py-20 md:py-28">
        <h2 className="heading">{t.systemsTitle}</h2>
        <p className="mt-5 max-w-[60ch] text-xl text-muted">
          {t.systemsIntro}
        </p>
        <div className="mt-12">
          {systems.map((s) => (
            <article
              key={s.slug}
              className="defer grid gap-x-16 gap-y-8 border-t-2 border-line py-12 lg:grid-cols-[5fr_7fr] lg:items-center"
            >
              <div>
                <h3 className="text-3xl leading-tight font-extrabold tracking-tight">
                  <Link href={path(lang, `/work/${s.slug}`)} className="hover:text-accent">
                    {s.name}
                  </Link>
                </h3>
                <p className="mt-3 max-w-[52ch] text-muted">{s.short}</p>
                <Link href={path(lang, `/work/${s.slug}`)} className="link mt-4 inline-block font-bold text-accent">
                  {t.how}<span className="sr-only">: {s.name}</span>
                </Link>
              </div>
              <div>
                <RouteMap stops={s.stops.map((x) => x.name)} label={t.route} rtl={rtl} />
                {s.screens && (
                  <figure className="mt-10">
                    <SiteGallery name={s.name} images={s.screens.images} t={t.gallery} tall={!s.sites} />
                    <figcaption className="mt-3 text-muted">{s.screens.caption}</figcaption>
                  </figure>
                )}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section id="websites" className="defer-page bg-surface">
        <div className="wrap py-20 md:py-28">
          <h2 className="heading">{t.websitesTitle}</h2>
          <div className="mt-14 grid gap-x-10 gap-y-16 md:grid-cols-2">
            {sites.map((s) => (
              <article key={s.id} className="defer-tall">
                <SiteGallery name={s.name} images={s.images} t={t.gallery} />
                <div className="mt-5 flex items-baseline justify-between gap-4">
                  <h3 className="text-2xl font-extrabold tracking-tight">{s.name}</h3>
                  <a href={s.url} target="_blank" rel="noopener" className="link shrink-0 font-bold text-accent">
                    {t.visit}<span className="sr-only">: {s.name}</span>
                  </a>
                </div>
                <p className="font-semibold">{s.kind}</p>
                <p className="mt-2 max-w-[60ch] text-muted">{s.description}</p>
                <p className="mt-2 text-muted">{t.builtWith} <List items={s.stack.split(", ")} comma={t.comma} /></p>
              </article>
            ))}
          </div>
          <article className="mt-20 grid items-center gap-x-14 gap-y-6 lg:grid-cols-[7fr_5fr]">
            <video
              src="/premium-theme.mp4"
              poster="/premium-theme.webp"
              width={1280}
              height={720}
              controls
              muted
              playsInline
              preload="none"
              aria-label={t.themeVideo}
              className="w-full rounded-xl bg-ink"
            />
            <div>
              <h3 className="text-2xl font-extrabold tracking-tight">{t.themeName}</h3>
              <p className="font-semibold">{t.themeStatus}</p>
              <p className="mt-2 max-w-[52ch] text-muted">
                {t.themeText}
              </p>
            </div>
          </article>
        </div>
      </section>

      <section id="experience" className="defer-page wrap grid gap-12 py-20 md:py-28 lg:grid-cols-[5fr_7fr] lg:gap-16">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <h2 className="heading">{t.experienceTitle}</h2>
          <p className="mt-5 max-w-[46ch] text-xl text-muted">
            {t.experienceIntro}
          </p>
          <ThemeArt
            light={careerLight}
            dark={careerDark}
            sizes="(min-width: 64rem) 32rem, 92vw"
            className="climb mt-10 max-w-xl"
          />
        </div>
        <ScrollLine
          items={jobs.map((job) => ({
            key: job.company,
            content: (
              <>
                <h3 className="text-2xl leading-tight font-extrabold tracking-tight">{job.role}</h3>
                <p className="mt-1 font-semibold">{job.company}</p>
                <p className="text-muted">{job.dates}</p>
                <ul className="mt-3 grid max-w-[64ch] gap-2 text-muted">
                  {job.points.map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>
              </>
            ),
          }))}
        />
      </section>

      <section id="skills" className="defer-page bg-surface">
        <div className="wrap py-20 md:py-28">
          <h2 className="heading">{t.skillsTitle}</h2>
          <dl className="mt-12">
            {skills.map((s) => (
              <div key={s.group} className="grid gap-x-16 gap-y-1 border-t-2 border-line py-5 md:grid-cols-[4fr_8fr]">
                <dt className="text-xl font-extrabold">{s.group}</dt>
                <dd className="text-lg text-muted"><List items={s.items} comma={t.comma} /></dd>
              </div>
            ))}
          </dl>

          <div className="mt-20 grid gap-12 md:grid-cols-[4fr_8fr] md:gap-16">
            <div>
              <h2 className="text-3xl font-extrabold tracking-tight">{t.education}</h2>
              <p className="mt-4 text-xl font-bold">{t.degree}</p>
              <p className="text-muted">{t.school}</p>
              <p className="mt-2 text-muted">
                {t.courses}
              </p>
            </div>
            <div>
              <h2 className="text-3xl font-extrabold tracking-tight">{t.certifications}</h2>
              <ul className="mt-4 grid gap-5">
                {certifications.map((c) => (
                  <li key={c.name}>
                    <p className="text-xl font-bold">{c.name}</p>
                    <p className="text-muted">{c.by}</p>
                    {c.detail && <p className="text-muted">{c.detail}</p>}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <Contact t={t} />
    </>
  );
}
