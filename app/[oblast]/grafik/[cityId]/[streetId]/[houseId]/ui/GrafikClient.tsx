"use client";

import { useEffect, useMemo, useState } from "react";
import { Slot, getCurrentSlot, getNextChange, hmToMinutes, humanDiffMinutes, nowMinutes } from "@/lib/time";

function Badge({ state }: { state: "on" | "off" }) {
  return (
    <span
      className={[
        "inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold",
        state === "on" ? "bg-white/10 text-white" : "bg-white text-black",
      ].join(" ")}
    >
      {state === "on" ? "Світло є" : "Світла немає"}
    </span>
  );
}

export default function GrafikClient({ today, tomorrow }: { today: Slot[]; tomorrow: Slot[] }) {
  const [now, setNow] = useState(nowMinutes());

  useEffect(() => {
    const t = setInterval(() => setNow(nowMinutes()), 1000);
    return () => clearInterval(t);
  }, []);

  const current = useMemo(() => getCurrentSlot(today, now), [today, now]);
  const next = useMemo(() => getNextChange(today, now), [today, now]);

  const countdown = useMemo(() => {
    if (!next) return null;
    const diff = hmToMinutes(next.from) - now;
    const safe = diff < 0 ? 0 : diff;
    return humanDiffMinutes(safe);
  }, [next, now]);

  return (
    <div className="grid gap-6">
      <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="text-sm text-white/70">Статус зараз</div>
          <Badge state={current?.state ?? "on"} />
        </div>

        <div className="mt-4 text-sm text-white/70">
          {next ? (
            <>
              Наступна зміна о <span className="font-semibold text-white/90">{next.from}</span>
              {countdown ? (
                <span className="ml-2 text-white/60">
                  (через {countdown.h} год {countdown.m} хв)
                </span>
              ) : null}
            </>
          ) : (
            "Немає даних про наступну зміну."
          )}
        </div>
      </div>

      <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
        <div className="text-sm font-semibold">Періоди на сьогодні</div>
        <div className="mt-4 grid gap-2">
          {today.map((s, i) => (
            <div
              key={i}
              className="flex items-center justify-between rounded-xl border border-white/10 bg-black/20 px-4 py-3"
            >
              <div className="text-sm">
                {s.from} — {s.to}
              </div>
              <div className="text-xs text-white/70">{s.state === "off" ? "OFF" : "ON"}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
        <div className="text-sm font-semibold">Завтра</div>
        <div className="mt-4 text-sm text-white/60">{tomorrow.length ? "Є дані" : "Немає даних"}</div>
      </div>
    </div>
  );
}
