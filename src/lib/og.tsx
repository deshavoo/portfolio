import { ImageResponse } from "next/og";
import { horizontal } from "./route";
import { ui } from "./ui";

export const ogSize = { width: 1200, height: 630 };

/** Share image: the title over the same route the page draws. */
export function ogImage(title: string, stops: string[]) {
  const route = horizontal(stops.length, true);
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", background: "#0a1338", color: "#fff", padding: 64 }}>
        <div style={{ display: "flex", fontSize: 84, fontWeight: 700, lineHeight: 1.05, letterSpacing: -3, maxWidth: 1000 }}>{title}</div>
        <svg width="1072" height="188" viewBox={`0 0 ${route.w} ${route.h}`}>
          <path d={route.d} fill="none" stroke="#7d9bff" strokeWidth="14" strokeLinejoin="round" strokeLinecap="round" />
          {route.stations.map((s, i) => (
            <circle key={i} cx={s.x} cy={s.y} r="15" fill={i === stops.length - 1 ? "#ffb31f" : "#0a1338"} stroke="#7d9bff" strokeWidth="6" />
          ))}
        </svg>
        <div style={{ display: "flex", fontSize: 32, color: "#b9c8f5" }}>{`${ui.en.name}, ${ui.en.title.replace(" | ", " and ")}`}</div>
      </div>
    ),
    ogSize,
  );
}
