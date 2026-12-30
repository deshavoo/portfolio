import Image, { type StaticImageData } from "next/image";

type Props = { light: StaticImageData; dark: StaticImageData; sizes: string; className?: string };

/** A decorative picture with a version per theme. The hidden one is lazy, so it is never downloaded. */
export default function ThemeArt({ light, dark, sizes, className = "" }: Props) {
  return (
    <div className={`theme-art ${className}`}>
      <Image src={light} alt="" sizes={sizes} className="art-light h-auto w-full" />
      <Image src={dark} alt="" sizes={sizes} className="art-dark h-auto w-full" />
    </div>
  );
}
