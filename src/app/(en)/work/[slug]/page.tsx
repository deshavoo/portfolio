import { systems } from "@/lib/systems";
import Work, { workMetadata } from "@/views/Work";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => systems.map(({ slug }) => ({ slug }));
export const generateMetadata = async ({ params }: Props) => workMetadata({ lang: "en", slug: (await params).slug });

export default async function Page({ params }: Props) {
  return <Work lang="en" slug={(await params).slug} />;
}
