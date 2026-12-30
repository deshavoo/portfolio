import type { StaticImageData } from "next/image";
import amalia1 from "@/images/amalia1.webp";
import amalia2 from "@/images/amalia2.webp";
import amalia3 from "@/images/amalia3.webp";
import atooz1 from "@/images/atooz1.webp";
import atooz2 from "@/images/atooz2.webp";
import atooz3 from "@/images/atooz3.webp";
import mira1 from "@/images/mira1.webp";
import mira2 from "@/images/mira2.webp";
import mira3 from "@/images/mira3.webp";
import mustaqbali1 from "@/images/mustaqbali1.webp";
import mustaqbali2 from "@/images/mustaqbali2.webp";
import mustaqbali3 from "@/images/mustaqbali3.webp";
import rnq1 from "@/images/rnq1.webp";
import rnq2 from "@/images/rnq2.webp";
import rnq3 from "@/images/rnq3.webp";
import contact1 from "@/images/contact1.webp";
import contact2 from "@/images/contact2.webp";
import contact3 from "@/images/contact3.webp";
import deshflix1 from "@/images/deshflix1.webp";
import deshflix2 from "@/images/deshflix2.webp";
import deshflix3 from "@/images/deshflix3.webp";
import kopi1 from "@/images/kopi1.webp";
import kopi2 from "@/images/kopi2.webp";
import kopi3 from "@/images/kopi3.webp";
import law1 from "@/images/lawfirm1.webp";
import law2 from "@/images/lawfirm2.webp";
import law3 from "@/images/lawfirm3.webp";
import nova1 from "@/images/nova1.webp";
import nova2 from "@/images/nova2.webp";
import nova3 from "@/images/nova3.webp";
import ria1 from "@/images/ria1.webp";
import ria2 from "@/images/ria2.webp";
import ria3 from "@/images/ria3.webp";
import servixa1 from "@/images/servixaos1.webp";
import servixa2 from "@/images/servixaos2.webp";
import servixa3 from "@/images/servixaos3.webp";
import skyline1 from "@/images/skyline1.webp";
import skyline2 from "@/images/skyline2.webp";
import skyline3 from "@/images/skyline3.webp";
import stark1 from "@/images/stark1.webp";
import stark2 from "@/images/stark2.webp";
import stark3 from "@/images/stark3.webp";

export type Site = {
  id: string;
  name: string;
  kind: string;
  description: string;
  stack: string;
  url: string;
  images: StaticImageData[];
};

export const sites: Site[] = [
  {
    id: "Mustaqbali",
    name: "Mustaqbali",
    kind: "Student guidance platform",
    description:
      "Helps high school students in Saudi Arabia choose a major, with guides to majors and universities, a weighted score calculator, an interests quiz, jobs and training.",
    stack: "Next.js",
    url: "https://mustaqbali-theta.vercel.app/",
    images: [mustaqbali1, mustaqbali2, mustaqbali3],
  },
  {
    id: "Amalia Jewellery",
    name: "Amalia Jewellery",
    kind: "Gold jewellery store",
    description:
      "An Arabic store for women's and children's jewellery, with customer accounts and a dashboard for the owner.",
    stack: "Next.js, Neon PostgreSQL, Drizzle, Better Auth",
    url: "https://amalia-five.vercel.app/",
    images: [amalia1, amalia2, amalia3],
  },
  {
    id: "RNQ Group",
    name: "RNQ Group",
    kind: "Coffee and sweets store",
    description:
      "An Arabic store for shoppers and businesses, with customer accounts, custom orders and delivery to Saudi Arabia or Egypt.",
    stack: "Next.js, Prisma, NextAuth",
    url: "https://rnqgroup.vercel.app/",
    images: [rnq1, rnq2, rnq3],
  },
  {
    id: "Mira Spa",
    name: "Mira Spa",
    kind: "Spa and massage centres",
    description:
      "An Arabic and English website for branches in Cairo, Giza and Alexandria, with services, articles for each area and booking on WhatsApp.",
    stack: "Next.js, React",
    url: "https://mira-spa.vercel.app/",
    images: [mira1, mira2, mira3],
  },
  {
    id: "Atooz",
    name: "Atooz",
    kind: "Marketing agency",
    description:
      "The agency's old website, rebuilt from the ground up in Arabic and English, with its own contact form service.",
    stack: "Next.js, Cloudflare, Firebase",
    url: "https://atooz.sa/",
    images: [atooz1, atooz2, atooz3],
  },
  {
    id: "STARK",
    name: "STARK",
    kind: "Sneaker store",
    description:
      "An Arabic sneaker store with brand filters, product pages, a cart and ordering over WhatsApp.",
    stack: "React, Vite, Tailwind CSS",
    url: "https://stark-store.vercel.app/",
    images: [stark1, stark2, stark3],
  },
  {
    id: "Law firm",
    name: "Law firm",
    kind: "Legal services",
    description:
      "An Arabic page for a law firm: practice areas, how the firm works, common questions, a contact form and WhatsApp.",
    stack: "React, Vite, Tailwind CSS",
    url: "https://law-firm-landing-page-swart.vercel.app/",
    images: [law1, law2, law3],
  },
  {
    id: "KOPÍ",
    name: "KOPÍ",
    kind: "Specialty coffee",
    description: "A dark, photo-led café site with the menu, the space and its location on Google Maps.",
    stack: "React, Tailwind CSS, Google Maps",
    url: "https://kopi-cafe-lyart.vercel.app/",
    images: [kopi1, kopi2, kopi3],
  },
  {
    id: "Ria Store",
    name: "Ria Store",
    kind: "Fashion storefront",
    description: "A fashion storefront with a lookbook and a view for each collection.",
    stack: "React, Tailwind CSS",
    url: "https://riaa-store.vercel.app/",
    images: [ria1, ria2, ria3],
  },
  {
    id: "DeshFlix",
    name: "DeshFlix",
    kind: "Movie web app",
    description: "Browse movies and TV with real-time search, category filters and trailer previews.",
    stack: "React, Tailwind CSS, TMDB API",
    url: "https://deshflix.vercel.app/",
    images: [deshflix1, deshflix2, deshflix3],
  },
  {
    id: "ServixaOS",
    name: "ServixaOS",
    kind: "Customer support company",
    description: "A business website with appointment booking and contact forms, delivered in the first month.",
    stack: "React, Tailwind CSS",
    url: "https://www.servixaos.com/",
    images: [servixa1, servixa2, servixa3],
  },
  {
    id: "Skyline Electrical",
    name: "Skyline Electrical",
    kind: "Electrical contractor",
    description: "A corporate website with services and a quote request form.",
    stack: "Next.js, TypeScript, Tailwind CSS",
    url: "https://skyline-lp.vercel.app/",
    images: [skyline1, skyline2, skyline3],
  },
  {
    id: "Contact Cars",
    name: "Contact Cars",
    kind: "Contact Financial Holding",
    description: "Front-end work on the company's website: interfaces for every screen size, connected to live data.",
    stack: "React, JavaScript, CSS",
    url: "https://www.contactcars.com/",
    images: [contact1, contact2, contact3],
  },
  {
    id: "Nova",
    name: "Nova",
    kind: "Fashion landing page",
    description: "A fashion page with product search, filters and a shopping bag, in plain HTML, CSS and JavaScript.",
    stack: "HTML, CSS, JavaScript",
    url: "https://nova-test-demo.vercel.app/",
    images: [nova1, nova2, nova3],
  },
];
