export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://portfolio-five-gules-41.vercel.app";

export const profile = {
  name: "Mostafa Hadeer",
  fullName: "Mostafa Hadeer Zakaria",
  email: "mostafahadeer909@gmail.com",
  phone: "+20 114 002 7672",
  phoneHref: "tel:+201140027672",
  whatsapp: "https://wa.me/201140027672",
  linkedin: "https://www.linkedin.com/in/mostafa-hadeer-b2a0bb371",
  github: "https://github.com/deshavoo",
  cv: "/MostafaHadeerZakariaUpCv.pdf",
};

export type Job = {
  role: string;
  company: string;
  dates: string;
  points: string[];
};

export const jobs: Job[] = [
  {
    role: "Software Engineer",
    company: "A2Z, Saudi marketing agency",
    dates: "Aug 2026 to present",
    points: [
      "Built the company's HR and operations platform: attendance, leave, payroll, tasks, customers and sales, hotel operations, documents and performance figures.",
      "Shipped 140+ releases to a self-hosted Ubuntu server, with automatic daily backups and rollback copies.",
      "Developed a real-time team chat with web notifications to move work conversations off WhatsApp.",
      "Secured accounts with passkeys, device management and detailed permissions for each role.",
      "Built an AI assistant, a remote device management system and an AI-assisted social publishing platform.",
    ],
  },
  {
    role: "Technical Support Advisor, Dish TV account",
    company: "Concentrix",
    dates: "Jan 2026 to Jul 2026",
    points: [
      "Troubleshot software, hardware and connectivity issues, documented cases in CRM systems and escalated complex problems to internal teams.",
    ],
  },
  {
    role: "Front-End Developer, freelance",
    company: "ServixaOS",
    dates: "Sep 2025 to Dec 2025",
    points: [
      "Designed, built and deployed a responsive business website, delivered within the first month of a 3-month contract.",
      "Provided 2 months of maintenance, bug fixes and performance improvements after launch.",
    ],
  },
  {
    role: "Front-End Developer",
    company: "Contact Financial Holding",
    dates: "Aug 2024 to Aug 2025",
    points: [
      "Developed and maintained the company's corporate website with React, JavaScript, HTML5 and CSS3.",
      "Built responsive UI components and integrated APIs and dynamic content in an Agile team.",
    ],
  },
  {
    role: "IT Operations Assistant",
    company: "The Address Investments",
    dates: "Mar 2023 to Sep 2023",
    points: [
      "Managed user accounts, software installation, system updates, internal databases and hardware troubleshooting.",
    ],
  },
  {
    role: "IT Help Desk Intern",
    company: "El Malahy",
    dates: "Jul 2022 to Oct 2022",
    points: [
      "Installed and configured Windows systems, maintained PCs and resolved hardware, software and network issues.",
    ],
  },
];

export const skills: { group: string; items: string[] }[] = [
  { group: "Languages", items: ["TypeScript", "JavaScript (ES6+)", "SQL", "HTML5", "CSS3", "C++", "Java"] },
  {
    group: "Front end",
    items: ["React", "Next.js (App Router)", "Angular", "Tailwind CSS", "shadcn/ui", "React Hook Form", "Zustand", "Redux", "Context API", "Arabic/English RTL interfaces"],
  },
  {
    group: "Back end",
    items: ["Node.js", "NestJS", "Fastify", "Express", "REST APIs", "WebSockets", "Server-Sent Events", "WebRTC", "Zod", "Background jobs (BullMQ)"],
  },
  {
    group: "Databases and storage",
    items: ["PostgreSQL", "Prisma", "Drizzle ORM", "Redis", "SQLite", "S3-compatible storage", "Vercel Blob"],
  },
  {
    group: "DevOps and infrastructure",
    items: ["Linux (Ubuntu Server)", "Docker", "systemd", "SSH", "Cloudflare (Tunnel, Access, Workers, TURN)", "Vercel", "Firebase Hosting", "Backups and release scripts"],
  },
  {
    group: "Security",
    items: ["Passkeys (WebAuthn)", "Role-based access control", "Two-factor authentication", "Zero Trust access"],
  },
  { group: "Desktop", items: ["Electron (Windows)"] },
  {
    group: "AI tools and integration",
    items: ["Claude Code", "OpenAI Codex", "Claude", "Gemini API", "Vercel AI SDK", "Agentic development workflows", "Prompt design"],
  },
  {
    group: "Testing, tools and design",
    items: ["Vitest", "Git", "GitHub", "Figma", "Photoshop", "Illustrator", "WordPress", "Strapi"],
  },
];

export const certifications = [
  { name: "Front-End Development Course", detail: "6 months, accredited by the Engineers Syndicate", by: "Eraasoft, 2025" },
  { name: "Web Development Course", detail: "24 hours", by: "Telecom Egypt (WE), 2024" },
  { name: "Flutter Levels 1 & 2, Networking Levels 1 & 2", detail: "", by: "Masa for Training and Consulting, 2022" },
];
