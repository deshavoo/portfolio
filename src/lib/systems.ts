import type { StaticImageData } from "next/image";
import amalia1 from "@/images/amalia1.webp";
import amalia2 from "@/images/amalia2.webp";
import callcenter1 from "@/images/callcenter1.webp";
import callcenter2 from "@/images/callcenter2.webp";
import callcenter3 from "@/images/callcenter3.webp";
import devices1 from "@/images/devices1.webp";
import devices2 from "@/images/devices2.webp";
import devices3 from "@/images/devices3.webp";
import erp1 from "@/images/erp1.webp";
import erp2 from "@/images/erp2.webp";
import erp3 from "@/images/erp3.webp";
import rnq1 from "@/images/rnq1.webp";
import social1 from "@/images/social1.webp";
import social2 from "@/images/social2.webp";
import social3 from "@/images/social3.webp";
import systemContent from "@/images/system-content.webp";
import systemSales from "@/images/system-sales.webp";
import systemTasks from "@/images/system-tasks.webp";

export type Stop = { name: string; note: string };

export type System = {
  slug: string;
  name: string;
  short: string;
  description: string;
  context: string;
  highlights: string[];
  stack: string[];
  /** Heading for the step-by-step section. */
  steps: string;
  stops: Stop[];
  screens?: { images: StaticImageData[]; caption: string };
  /** Ids from sites.ts to show on the system page. */
  sites?: string[];
};

export const systems: System[] = [
  {
    slug: "hr-operations-platform",
    name: "HR and operations platform",
    short:
      "One place for a Saudi marketing agency to run its day: attendance, leave, payroll, tasks, customers, sales and documents, in Arabic and English. 140+ releases so far.",
    description:
      "An HR and operations platform built with Next.js, NestJS, PostgreSQL and Prisma: 110+ data models, 140+ production releases, passkeys, real-time chat and an AI assistant.",
    context: "Built at A2Z for the company's own teams",
    highlights: [
      "Attendance, leave, payroll, tasks, customers and sales, hotel operations, documents and performance figures in one place, in Arabic and English.",
      "A PostgreSQL database with 110+ data models, managed with Prisma.",
      "140+ releases on a self-hosted server, with automatic daily backups and a copy to go back to if an update goes wrong.",
      "Team chat with voice notes, polls, groups, read receipts and search, so work conversations can move off WhatsApp.",
      "Sign-in with passkeys instead of passwords, control over signed-in devices, and detailed permissions for each role.",
      "An AI assistant that understands spoken Egyptian Arabic. It changes nothing until the user confirms.",
    ],
    stack: ["Next.js", "NestJS", "PostgreSQL", "Prisma", "Google Gemini", "WebAuthn", "Cloudflare Tunnel", "Cloudflare Access", "Ubuntu Server"],
    screens: {
      images: [systemTasks, systemSales, systemContent],
      caption: "Tasks, sales and the content plan. Names and figures are sample data.",
    },
    steps: "What happens when an employee clocks in",
    stops: [
      { name: "Browser", note: "An employee presses one button to clock in, in Arabic or English." },
      { name: "Cloudflare", note: "Checks who is asking before the request reaches the server." },
      { name: "Next.js", note: "Runs the screens for attendance, tasks, payroll and the rest." },
      { name: "NestJS", note: "Makes sure this employee is allowed to do it, then records the time." },
      { name: "PostgreSQL", note: "The record is stored safely in the database." },
    ],
  },
  {
    slug: "remote-device-management",
    name: "Remote device management",
    short:
      "Help a colleague without walking to their desk. See and control company PCs from one dashboard, only after the person using the PC agrees.",
    description:
      "A remote device management system for company PCs with an Electron agent, Fastify, WebSocket and WebRTC. Consent-based screen control and power actions.",
    context: "Built at A2Z",
    highlights: [
      "Screen control starts only after the person at the PC agrees.",
      "Power actions on company PCs from the dashboard.",
      "A small Windows app, built with Electron, on each PC.",
      "A live screen over WebRTC, and instant commands over WebSocket.",
    ],
    stack: ["Electron", "Fastify", "WebSocket", "WebRTC"],
    screens: {
      images: [devices1, devices2, devices3],
      caption: "The device list, the warning before a restart, and the activity log. The interface is in Arabic, with sample data.",
    },
    steps: "What happens when support takes over a PC",
    stops: [
      { name: "Dashboard", note: "A support admin asks to control a company PC." },
      { name: "Fastify", note: "The server receives the request and finds the right PC." },
      { name: "WebSocket", note: "The request reaches the PC instantly, over a connection that is already open." },
      { name: "Consent", note: "The person at the PC is asked first. Nothing is shared without a yes." },
      { name: "WebRTC", note: "The live screen opens and the admin can start helping." },
    ],
  },
  {
    slug: "social-publishing-platform",
    name: "Social publishing platform",
    short:
      "Takes a social media post from first draft to published. AI helps with the writing, a person approves it, and it goes out on time.",
    description:
      "An AI-assisted social media publishing platform with writing, fact-checking, approval and scheduling, built with Next.js, BullMQ, Redis, Docker and the Meta Graph API.",
    context: "Built at A2Z",
    highlights: [
      "AI helps write the post, and a separate step checks the facts.",
      "Nothing is published without approval.",
      "Posts are scheduled ahead and go out on their own, using BullMQ and Redis.",
      "Publishing through Meta's official API, and video made with Remotion.",
    ],
    stack: ["Next.js", "BullMQ", "Redis", "Docker", "Meta Graph API", "Remotion"],
    screens: {
      images: [social1, social2, social3],
      caption: "The desk, the approval queue and post performance. Brands and figures are sample data.",
    },
    steps: "What happens before a post goes live",
    stops: [
      { name: "Draft", note: "AI helps write the first version." },
      { name: "Fact-check", note: "The facts in the post are checked before anyone approves it." },
      { name: "Approval", note: "A person approves the post or sends it back for changes." },
      { name: "BullMQ", note: "The post waits in a queue until its scheduled time." },
      { name: "Meta Graph API", note: "Meta's API publishes the post." },
    ],
  },
  {
    slug: "offline-erp-pos",
    name: "Offline ERP and point of sale",
    short:
      "A Windows program that keeps a shop selling when the internet is down: products, prices, stock, sales, customers, suppliers and cash boxes.",
    description:
      "An offline ERP and point of sale system for Windows, built with Electron, React, Express, PostgreSQL and Prisma on a layered repository and service architecture.",
    context: "Windows desktop application",
    highlights: [
      "Products, pricing, inventory and warehouses.",
      "Sales, customers, suppliers and cash boxes.",
      "Permissions for each kind of user.",
      "Business rules and data access kept in separate layers, so each can change without breaking the other.",
    ],
    stack: ["Electron", "React", "Express", "PostgreSQL", "Prisma"],
    screens: {
      images: [erp1, erp2, erp3],
      caption: "The sales screen, stock movements and customers. The interface is in Arabic, with sample data.",
    },
    steps: "What happens when a cashier makes a sale",
    stops: [
      { name: "Sales screen", note: "The cashier completes a sale on a Windows PC." },
      { name: "Express", note: "The program handles the sale without needing the internet." },
      { name: "Services", note: "Prices, stock and the cashier's permissions are checked." },
      { name: "Repositories", note: "A separate layer prepares the data to be saved." },
      { name: "PostgreSQL", note: "The sale is stored in the database." },
    ],
  },
  {
    slug: "call-center-system",
    name: "Call center system",
    short:
      "Agents answer customer calls from the browser, with no desk phone. It covers call queues, customer records and call statistics.",
    description:
      "A browser-based call center system with a softphone, agent extensions, call queues, customer records and statistics. Built with React, JsSIP, Fastify, Prisma and Asterisk ARI.",
    context: "Web application",
    highlights: [
      "A phone that runs inside the browser, built on JsSIP.",
      "An extension for each agent, and queues for waiting calls, through Asterisk.",
      "Customer records next to the call.",
      "Statistics on calls.",
    ],
    stack: ["React", "JsSIP", "Fastify", "Prisma", "Asterisk ARI"],
    screens: {
      images: [callcenter1, callcenter2, callcenter3],
      caption: "The day's numbers, the call list and a customer's record. The interface is in Arabic, with sample data.",
    },
    steps: "What happens when a customer calls",
    stops: [
      { name: "Caller", note: "A customer calls in." },
      { name: "Asterisk", note: "The phone server receives the call." },
      { name: "Queue", note: "The call waits for the next agent." },
      { name: "Softphone", note: "The agent answers from the browser." },
      { name: "Records", note: "The customer's record and the call statistics are updated." },
    ],
  },
  {
    slug: "ecommerce-stores",
    name: "Full-stack online stores",
    short:
      "Two complete online stores: Amalia Jewellery, and a sweets and bakery store for RNQ Group. Each has an Arabic storefront and an admin area for its owner.",
    description:
      "Full-stack e-commerce stores with Arabic RTL storefronts and admin management: Amalia Jewellery and a sweets and bakery store, built with Next.js and PostgreSQL.",
    context: "Two stores, built with Next.js",
    highlights: [
      "Amalia Jewellery: Next.js, Neon PostgreSQL, Drizzle, Better Auth and Vercel Blob.",
      "RNQ Group sweets and bakery store: Next.js, Prisma and NextAuth.",
      "Arabic storefronts, laid out from right to left.",
      "An admin area for managing each store.",
    ],
    stack: ["Next.js", "Neon PostgreSQL", "Drizzle", "Better Auth", "Vercel Blob", "Prisma", "NextAuth"],
    sites: ["Amalia Jewellery", "RNQ Group"],
    screens: {
      images: [amalia1, rnq1, amalia2],
      caption: "Amalia Jewellery and RNQ Group, from the live stores.",
    },
    steps: "What happens when a shopper opens the store",
    stops: [
      { name: "Storefront", note: "A shopper browses the products in Arabic." },
      { name: "Next.js", note: "Runs the storefront and the owner's admin area." },
      { name: "Better Auth", note: "Signs customers in to their accounts." },
      { name: "Drizzle", note: "Asks the database for what the shopper needs." },
      { name: "Neon", note: "The cloud database that holds the store's data." },
    ],
  },
  {
    slug: "school-admissions-dashboard",
    name: "School websites and admissions",
    short:
      "Improved 8 school websites and gave the admissions team one dashboard for applications, with export to Excel.",
    description:
      "8 Angular school websites improved, and their Firebase backend replaced with a self-hosted Node.js, Express and PostgreSQL admissions dashboard with Excel export.",
    context: "8 websites, one dashboard",
    highlights: [
      "Improvements across 8 school websites built with Angular.",
      "Moved from Firebase to a self-hosted server.",
      "An admissions dashboard built with Node.js, Express and PostgreSQL.",
      "Export to Excel.",
    ],
    stack: ["Angular", "Node.js", "Express", "PostgreSQL"],
    steps: "What happens when an application is sent",
    stops: [
      { name: "School site", note: "An application is sent from one of the 8 school websites." },
      { name: "Express", note: "The server receives the application." },
      { name: "PostgreSQL", note: "The application is stored in the database." },
      { name: "Dashboard", note: "The admissions team reviews it." },
      { name: "Excel", note: "The team exports the list to a spreadsheet." },
    ],
  },
];

/** The requests a visitor can send from the hero. */
export type Request = { label: string; slug: string; stops: Stop[]; assistant?: boolean };
export const requests: Request[] = [
  { label: "Employee clocks in", slug: "hr-operations-platform", stops: systems[0].stops },
  {
    label: "AI assistant takes a request",
    assistant: true,
    slug: "hr-operations-platform",
    stops: [
      { name: "Voice", note: "Someone asks for something in Egyptian Arabic." },
      { name: "Gemini", note: "Google's AI model understands the request and suggests a change." },
      { name: "Confirmation", note: "Nothing happens until the user says yes." },
      { name: "NestJS", note: "The server carries out the change the user approved." },
      { name: "PostgreSQL", note: "The change is saved in the database." },
    ],
  },
  { label: "Support controls a PC", slug: "remote-device-management", stops: systems[1].stops },
  { label: "Post gets published", slug: "social-publishing-platform", stops: systems[2].stops },
];
