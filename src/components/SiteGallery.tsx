"use client";

import Image, { type StaticImageData } from "next/image";
import { useRef, useState } from "react";
import type { Ui } from "@/lib/ui";

type Props = { name: string; images: StaticImageData[]; tall?: boolean; t: Ui["gallery"] };

export default function SiteGallery({ name, images, tall, t }: Props) {
  const strip = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);

  const go = (to: number) => {
    const el = strip.current;
    if (!el) return;
    // Right-to-left strips count scrollLeft down from zero.
    const sign = getComputedStyle(el).direction === "rtl" ? -1 : 1;
    el.scrollTo({ left: sign * to * el.clientWidth });
  };

  return (
    <div className="site-shot relative overflow-hidden rounded-xl bg-ink">
      <div
        ref={strip}
        tabIndex={images.length > 1 ? 0 : undefined}
        role="group"
        aria-label={`${t.shots} ${name}`}
        onScroll={(e) => setIndex(Math.round(Math.abs(e.currentTarget.scrollLeft) / e.currentTarget.clientWidth))}
        className={`strip flex ${tall ? "aspect-[16/10]" : "aspect-[19/9]"} snap-x snap-mandatory overflow-x-auto`}
      >
        {images.map((img, i) => (
          <Image
            key={img.src}
            src={img}
            alt={`${name}, ${t.shot} ${i + 1} ${t.of} ${images.length}`}
            placeholder="blur"
            sizes={tall ? "(min-width: 1280px) 1248px, 92vw" : "(min-width: 1280px) 600px, (min-width: 768px) 46vw, 92vw"}
            className="h-full w-full shrink-0 snap-start object-cover object-top"
          />
        ))}
      </div>
      {images.length > 1 && (
        <div className="absolute end-3 bottom-3 flex items-center gap-1 rounded-full bg-ink px-1 text-white">
          <button type="button" className="shot-button" aria-label={`${t.previous} ${name}`} disabled={index === 0} onClick={() => go(index - 1)}>
            <Chevron flip />
          </button>
          <span className="text-sm tabular-nums" dir="ltr" aria-hidden="true">
            {index + 1}/{images.length}
          </span>
          <button type="button" className="shot-button" aria-label={`${t.next} ${name}`} disabled={index === images.length - 1} onClick={() => go(index + 1)}>
            <Chevron />
          </button>
        </div>
      )}
    </div>
  );
}

const Chevron = ({ flip }: { flip?: boolean }) => (
  <svg viewBox="0 0 20 20" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className={flip ? "ltr:rotate-180" : "rtl:rotate-180"} aria-hidden="true">
    <path d="M8 4l6 6-6 6" />
  </svg>
);
