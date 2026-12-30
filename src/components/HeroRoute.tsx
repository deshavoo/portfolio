"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import RouteMap from "./RouteMap";
import type { Request } from "@/lib/systems";
import { path, type Lang, type Ui } from "@/lib/ui";

type Props = {
  requests: Request[];
  lang: Lang;
  t: Pick<Ui, "sendRequest" | "sendRequestLabel" | "seeHow" | "route">;
};

export default function HeroRoute({ requests, lang, t }: Props) {
  const [picked, setPicked] = useState(0);
  const [runId, setRunId] = useState(0);
  const [stop, setStop] = useState(0);
  const request = requests[picked];
  const names = useMemo(() => request.stops.map((s) => s.name), [request]);
  const now = request.stops[stop];

  return (
    <div>
      <div className="flex flex-wrap items-center gap-2" role="group" aria-label={t.sendRequestLabel}>
        <span className="me-2 w-full text-lg text-soft sm:w-auto">{t.sendRequest}</span>
        {requests.map((r, i) => (
          <button
            key={r.label}
            type="button"
            aria-pressed={i === picked}
            onClick={() => {
              setPicked(i);
              setStop(0);
              setRunId((id) => id + 1);
            }}
            className="chip"
          >
            {r.label}
          </button>
        ))}
      </div>
      <div className="mt-6">
        <RouteMap key={runId} stops={names} label={t.route} rtl={lang === "ar"} big onStop={setStop} />
      </div>
      <div className="mt-4 flex min-h-20 flex-wrap items-start justify-between gap-x-10 gap-y-3 text-lg">
        <p className="max-w-[60ch]">
          <strong>{now.name}:</strong> {now.note}
        </p>
        <Link href={path(lang, `/work/${request.slug}`)} className="link">
          {t.seeHow}
        </Link>
      </div>
    </div>
  );
}
