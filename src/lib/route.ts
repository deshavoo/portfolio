/** Geometry for the route maps: pure functions, so the server can draw them. */
export type Point = { x: number; y: number };
export type Route = {
  w: number;
  h: number;
  d: string;
  stations: Point[];
  /** Where each station sits along the line, from 0 to 1. */
  fractions: number[];
  at: (p: number) => Point;
};

const dist = (a: Point, b: Point) => Math.hypot(b.x - a.x, b.y - a.y);

function build(w: number, h: number, stations: Point[], bend: (a: Point, b: Point) => Point[]): Route {
  const pts: Point[] = [stations[0]];
  const marks = [0];
  let len = 0;
  for (let i = 1; i < stations.length; i++) {
    for (const p of [...bend(stations[i - 1], stations[i]), stations[i]]) {
      len += dist(pts[pts.length - 1], p);
      pts.push(p);
    }
    marks.push(len);
  }
  return {
    w,
    h,
    stations,
    d: "M" + pts.map((p) => `${p.x} ${p.y}`).join("L"),
    fractions: marks.map((m) => m / len),
    at(p) {
      let left = Math.min(Math.max(p, 0), 1) * len;
      for (let i = 1; i < pts.length; i++) {
        const l = dist(pts[i - 1], pts[i]);
        if (left <= l && l > 0) {
          const t = left / l;
          return {
            x: pts[i - 1].x + (pts[i].x - pts[i - 1].x) * t,
            y: pts[i - 1].y + (pts[i].y - pts[i - 1].y) * t,
          };
        }
        left -= l;
      }
      return pts[pts.length - 1];
    },
  };
}

export function horizontal(n: number, big: boolean, rtl = false): Route {
  const [w, h, pad, top, bottom] = big ? [1200, 210, 20, 70, 140] : [640, 150, 14, 50, 100];
  const low = (i: number) => (big ? i % 4 === 2 || i % 4 === 3 : i % 2 === 1);
  const stations = Array.from({ length: n }, (_, i) => ({
    x: pad + ((rtl ? n - 1 - i : i) * (w - pad * 2)) / (n - 1),
    y: low(i) ? bottom : top,
  }));
  return build(w, h, stations, (a, b) => {
    const dy = Math.abs(b.y - a.y);
    if (!dy) return [];
    const run = ((Math.abs(b.x - a.x) - dy) / 2) * Math.sign(b.x - a.x);
    return [{ x: a.x + run, y: a.y }, { x: b.x - run, y: b.y }];
  });
}

export function vertical(n: number, rtl = false): Route {
  const w = 320;
  const side = (x: number) => (rtl ? w - x : x);
  const stations = Array.from({ length: n }, (_, i) => ({
    x: side(i % 4 === 2 || i % 4 === 3 ? 52 : 20),
    y: 20 + i * 60,
  }));
  return build(w, 40 + (n - 1) * 60, stations, (a, b) => {
    const dx = Math.abs(b.x - a.x);
    if (!dx) return [];
    const run = (b.y - a.y - dx) / 2;
    return [{ x: a.x, y: a.y + run }, { x: b.x, y: b.y - run }];
  });
}
