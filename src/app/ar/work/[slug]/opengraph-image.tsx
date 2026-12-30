import { ogImage, ogSize } from "@/lib/og";
import { systems } from "@/lib/systems";

export const size = ogSize;
export const contentType = "image/png";
export const alt = "A system built by Mostafa Hadeer";
export const generateStaticParams = () => systems.map(({ slug }) => ({ slug }));

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const system = systems.find((s) => s.slug === slug) ?? systems[0];
  return ogImage(system.name, system.stops.map((s) => s.name));
}
