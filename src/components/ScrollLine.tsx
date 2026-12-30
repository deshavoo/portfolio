"use client";

import { useEffect, useRef, type ReactNode } from "react";

/** An ordered list on a line. The dot follows the reader down the page. */
export default function ScrollLine({ items }: { items: { key: string; content: ReactNode }[] }) {
  const list = useRef<HTMLOListElement>(null);

  useEffect(() => {
    const ol = list.current;
    if (!ol) return;
    let frame = 0;
    let marks: number[] = [];
    const stations = Array.from(ol.children) as HTMLElement[];

    const draw = () => {
      frame = 0;
      const end = marks[marks.length - 1] || 1;
      const y = Math.min(Math.max(innerHeight * 0.55 - ol.getBoundingClientRect().top, 0), end);
      ol.style.setProperty("--y", `${y}px`);
      ol.style.setProperty("--p", String(y / end));
      stations.forEach((li, i) => li.toggleAttribute("data-reached", marks[i] <= y + 1));
    };
    const request = () => {
      frame ||= requestAnimationFrame(draw);
    };
    const measure = new ResizeObserver(() => {
      marks = stations.map((li) => li.offsetTop);
      ol.style.setProperty("--end", `${marks[marks.length - 1]}px`);
      request();
    });
    const near = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) addEventListener("scroll", request, { passive: true });
      else removeEventListener("scroll", request);
      request();
    });
    measure.observe(ol);
    near.observe(ol);
    return () => {
      measure.disconnect();
      near.disconnect();
      removeEventListener("scroll", request);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <ol ref={list} className="scroll-line">
      {items.map((item) => (
        <li key={item.key}>{item.content}</li>
      ))}
    </ol>
  );
}
