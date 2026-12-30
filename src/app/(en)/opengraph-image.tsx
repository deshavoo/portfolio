import { ogImage, ogSize } from "@/lib/og";
import { systems } from "@/lib/systems";

export const size = ogSize;
export const contentType = "image/png";
export const alt = "Mostafa Hadeer, Software Engineer and Full-Stack Developer";

export default function Image() {
  return ogImage("You bring the idea. I build the whole system.", systems[0].stops.map((s) => s.name));
}
