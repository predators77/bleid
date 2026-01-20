// lib/time.ts
// Helpers to calculate current state and countdown.

export type SlotState = "on" | "off";
export type Slot = { from: string; to: string; state: SlotState };

export function hmToMinutes(hm: string): number {
  const [h, m] = hm.split(":").map(Number);
  return h * 60 + m;
}

export function nowMinutes(): number {
  const d = new Date();
  return d.getHours() * 60 + d.getMinutes();
}

export function getCurrentSlot(slots: Slot[], nowMin: number) {
  return slots.find((s) => nowMin >= hmToMinutes(s.from) && nowMin < hmToMinutes(s.to));
}

export function getNextChange(slots: Slot[], nowMin: number) {
  const next = slots
    .map((s) => ({ start: hmToMinutes(s.from), slot: s }))
    .filter((x) => x.start > nowMin)
    .sort((a, b) => a.start - b.start)[0];

  return next?.slot ?? null;
}

export function humanDiffMinutes(diffMin: number) {
  const h = Math.floor(diffMin / 60);
  const m = diffMin % 60;
  return { h, m };
}
