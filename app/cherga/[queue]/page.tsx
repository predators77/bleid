import zakarpat from "@/data/places.zakarpat.json";
import type { Slot } from "@/lib/time";

export default function Page({ params }: { params: { queue: string } }) {
  const db: any = zakarpat;
  const slots: Slot[] = db.queues?.[params.queue] ?? [];

  return (
    <main className="mx-auto max-w-3xl px-4 py-10">
      <h1 className="text-2xl font-semibold">Черга {params.queue}</h1>

      <div className="mt-6 rounded-2xl border border-white/10 bg-white/5 p-5">
        <div className="text-sm font-semibold">Періоди на сьогодні</div>
        <div className="mt-4 grid gap-2">
          {slots.length ? (
            slots.map((s, i) => (
              <div key={i} className="flex items-center justify-between rounded-xl border border-white/10 bg-black/20 px-4 py-3">
                <div className="text-sm">{s.from} — {s.to}</div>
                <div className="text-xs text-white/70">{s.state === "off" ? "OFF" : "ON"}</div>
              </div>
            ))
          ) : (
            <div className="text-sm text-white/60">Немає даних</div>
          )}
        </div>
      </div>
    </main>
  );
}
