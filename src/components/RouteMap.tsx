"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { horizontal, vertical, type Route } from "@/lib/route";

type Props = {
  stops: string[];
  big?: boolean;
  rtl?: boolean;
  label: string;
  /** Called each time the request reaches a stop. */
  onStop?: (index: number) => void;
};

const TRAVEL = 620;
const DWELL = 480;
const ease = (t: number) => (t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2);

/** A line with one station per technology, and one request that travels it. */
export default function RouteMap({ stops, big = false, rtl = false, label, onStop }: Props) {
  const root = useRef<HTMLDivElement>(null);
  const frame = useRef(0);
  const wait = useRef(0);
  const [reached, setReached] = useState(-1);
  const n = stops.length;
  const routes = useMemo(() => [horizontal(n, big, rtl), vertical(n, rtl)], [n, big, rtl]);

  const place = useCallback(
    (from: number, t: number) => {
      root.current?.querySelectorAll("svg").forEach((svg, i) => {
        if (!svg.getClientRects().length) return;
        const f = routes[i].fractions;
        const to = f[Math.min(from + 1, f.length - 1)];
        const p = f[from] + (to - f[from]) * t;
        const { x, y } = routes[i].at(p);
        svg.querySelector("[data-dot]")?.setAttribute("transform", `translate(${x} ${y})`);
        svg.querySelector("[data-trail]")?.setAttribute("stroke-dashoffset", String(1 - p));
      });
    },
    [routes],
  );

  const run = useCallback(() => {
    cancelAnimationFrame(frame.current);
    const arrive = (i: number) => {
      setReached(i);
      onStop?.(i);
    };
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      place(n - 1, 0);
      arrive(n - 1);
      return;
    }
    let last = -1;
    let start = 0;
    const tick = (now: number) => {
      start ||= now;
      const total = now - start;
      const leg = Math.min(Math.floor(total / (TRAVEL + DWELL)), n - 1);
      const into = total - leg * (TRAVEL + DWELL) - DWELL;
      if (leg !== last) arrive((last = leg));
      place(leg, ease(Math.min(Math.max(into / TRAVEL, 0), 1)));
      if (leg < n - 1) frame.current = requestAnimationFrame(tick);
    };
    frame.current = requestAnimationFrame(tick);
  }, [n, onStop, place]);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const seen = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        seen.disconnect();
        // Let the page finish loading before anything moves.
        const start = () => {
          wait.current = window.setTimeout(run, 350);
        };
        if (document.readyState === "complete") start();
        else window.addEventListener("load", start, { once: true });
      },
      { threshold: 0.6 },
    );
    seen.observe(el);
    return () => {
      seen.disconnect();
      clearTimeout(wait.current);
      cancelAnimationFrame(frame.current);
    };
  }, [run]);

  return (
    <div
      ref={root}
      className="route @container"
      role="img"
      aria-label={`${label}: ${stops.join(rtl ? "، ثم " : ", then ")}`}
      onPointerEnter={(e) => {
        if (!big && e.pointerType === "mouse" && reached === n - 1) run();
      }}
    >
      <Line route={routes[0]} stops={stops} reached={reached} big={big} rtl={rtl} />
      <Line route={routes[1]} stops={stops} reached={reached} big={big} rtl={rtl} upright />
    </div>
  );
}

function Line(props: { route: Route; stops: string[]; reached: number; big: boolean; rtl: boolean; upright?: boolean }) {
  const { route, stops, reached, big, rtl, upright } = props;
  // text-anchor follows the page direction: "start" is the right edge in Arabic.
  const back = rtl ? 1 : -1;
  const heavy = big || upright;
  const width = heavy ? 12 : 8;
  const r = heavy ? 12 : 9;
  const middle = route.h / 2;
  const start = route.stations[0];

  return (
    <svg
      viewBox={`0 0 ${route.w} ${route.h}`}
      className={upright ? (big ? "route-tall-big" : "route-tall") : big ? "route-wide-big" : "route-wide"}
      fill="none"
      strokeLinejoin="round"
      strokeLinecap="round"
      aria-hidden="true"
    >
      <path d={route.d} className="route-track" strokeWidth={width} />
      <path
        data-trail
        d={route.d}
        className="route-trail"
        strokeWidth={width}
        pathLength={1}
        strokeDasharray="1 1"
        strokeDashoffset={1}
      />
      {route.stations.map((s, i) => {
        const above = s.y < middle;
        const label = upright
          ? { x: rtl ? route.w - 84 : 84, y: s.y + 7, textAnchor: "start" as const }
          : {
              x: i === 0 ? s.x + r * back : i === stops.length - 1 ? s.x - r * back : s.x,
              y: above ? s.y - r - 14 : s.y + r + (big ? 32 : 26),
              textAnchor: i === 0 ? ("start" as const) : i === stops.length - 1 ? ("end" as const) : ("middle" as const),
            };
        return (
          <g key={i} data-reached={i <= reached} data-current={i === reached} className="route-station">
            <circle cx={s.x} cy={s.y} r={r} strokeWidth={heavy ? 5 : 4} />
            <text {...label} fontSize={upright ? 17 : big ? 23 : 18}>
              {stops[i]}
            </text>
          </g>
        );
      })}
      <g data-dot transform={`translate(${start.x} ${start.y})`}>
        <circle r={r + 5} className="route-dot" strokeWidth={heavy ? 5 : 4} />
      </g>
    </svg>
  );
}
