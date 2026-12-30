import arContent from "@/images/system-ar-content.webp";
import arSales from "@/images/system-ar-sales.webp";
import arTasks from "@/images/system-ar-tasks.webp";
import { certificationsAr, jobsAr, requestsAr, sitesAr, skillGroupsAr, skillItemsAr, systemsAr } from "./arabic";
import { certifications, jobs, skills } from "./profile";
import { sites, type Site } from "./sites";
import { requests, systems, type Request, type Stop, type System } from "./systems";
import type { Lang } from "./ui";

const toStops = (list: [string, string][]): Stop[] => list.map(([name, note]) => ({ name, note }));

const localSystems: System[] = systems.map((s) => {
  const { stops, steps, caption, ...text } = systemsAr[s.slug];
  return {
    ...s,
    ...text,
    steps,
    stops: toStops(stops),
    screens: s.screens && { images: [arTasks, arSales, arContent], caption: caption ?? "" },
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
