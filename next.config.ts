import type { NextConfig } from "next";

// EmailJS IDs are public: the browser sends them with every message.
// Variables set on Vercel override these defaults.
const env = (name: string, fallback: string) =>
  process.env[`NEXT_PUBLIC_${name}`] || process.env[`VITE_${name}`] || fallback;

const nextConfig: NextConfig = {
  images: { formats: ["image/avif", "image/webp"] },
  poweredByHeader: false,
  turbopack: { root: import.meta.dirname },
  experimental: { globalNotFound: true },
  env: {
    EMAILJS_SERVICE_ID: env("EMAILJS_SERVICE_ID", "service_0ldcqv2"),
    EMAILJS_TEMPLATE_ID: env("EMAILJS_TEMPLATE_ID", "template_pc7cext"),
    EMAILJS_PUBLIC_KEY: env("EMAILJS_PUBLIC_KEY", "l5AMqt3kPqmat5Gxn"),
  },
};

export default nextConfig;
