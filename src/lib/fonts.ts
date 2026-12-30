import { Overpass } from "next/font/google";

// Shared by both languages, so the browser downloads it once.
// No Arial fallback: Arial has Arabic letters and would win over Alexandria.
export const overpass = Overpass({ subsets: ["latin"], variable: "--font-latin", display: "swap", adjustFontFallback: false });
