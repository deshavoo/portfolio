import type { NextConfig } from "next";

const env = (name: string) =>
  process.env[`NEXT_PUBLIC_${name}`] ?? process.env[`VITE_${name}`] ?? "";

const nextConfig: NextConfig = {
  images: { formats: ["image/avif", "image/webp"] },
  poweredByHeader: false,
  turbopack: { root: import.meta.dirname },
  experimental: { globalNotFound: true },
  // The contact form keeps working with the VITE_* variables already set on Vercel.
  env: {
    EMAILJS_SERVICE_ID: env("EMAILJS_SERVICE_ID"),
    EMAILJS_TEMPLATE_ID: env("EMAILJS_TEMPLATE_ID"),
    EMAILJS_PUBLIC_KEY: env("EMAILJS_PUBLIC_KEY"),
  },
};

export default nextConfig;
