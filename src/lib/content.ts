import type { StaticImageData } from "next/image";
import arContent from "@/images/system-ar-content.webp";
import arSales from "@/images/system-ar-sales.webp";
import arTasks from "@/images/system-ar-tasks.webp";
import arSocial1 from "@/images/social-ar-1.webp";
import arSocial2 from "@/images/social-ar-2.webp";
import arSocial3 from "@/images/social-ar-3.webp";
import { certificationsAr, jobsAr, requestsAr, sitesAr, skillGroupsAr, skillItemsAr, systemsAr } from "./arabic";
import { certifications, jobs, skills } from "./profile";
import { sites, type Site } from "./sites";
import { requests, systems, type Request, type Stop, type System } from "./systems";
import type { Lang } from "./ui";

const toStops = (list: [string, string][]): Stop[] => list.map(([name, note]) => ({ name, note }));

// Systems with an Arabic version of their screens. The rest use the same images in both languages.
const arabicScreens: Record<string, StaticImageData[]> = {
  "hr-operations-platform": [arTasks, arSales, arContent],
  "social-publishing-platform": [arSocial1, arSocial2, arSocial3],
};

const localSystems: System[] = systems.map((s) => {
  const { stops, steps, caption, ...text } = systemsAr[s.slug];
  return {
    ...s,
    ...text,
    steps,
    stops: toStops(stops),
    screens: s.screens && { images: arabicScreens[s.slug] ?? s.screens.images, caption: caption ?? "" },
  };
});

const localSites: Site[] = sites.map((s) => {
  const [name, kind, description] = sitesAr[s.id];
  return { ...s, name, kind, description };
});

const localRequests: Request[] = requests.map((r, i) => ({
  ...r,
  label: requestsAr.labels[i],
  stops: r.assistant ? toStops(requestsAr.assistant) : localSystems.find((s) => s.slug === r.slug)!.stops,
}));

const content = {
  en: { systems, sites, requests, jobs, skills, certifications },
  ar: {
    systems: localSystems,
    sites: localSites,
    requests: localRequests,
    jobs: jobsAr,
    skills: skills.map((s) => ({ group: skillGroupsAr[s.group], items: s.items.map((i) => skillItemsAr[i] ?? i) })),
    certifications: certificationsAr,
  },
};

export const getContent = (lang: Lang) => content[lang];
