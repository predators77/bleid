import { NextResponse } from "next/server";
import regions from "@/data/regions.json";
import zakarpat from "@/data/places.zakarpat.json";

type Kind = "region" | "city" | "street" | "house" | "queue";

function norm(s: string) {
  return s.toLowerCase().trim();
}

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const kind = (searchParams.get("kind") || "region") as Kind;
  const q = norm(searchParams.get("q") || "");
  const oblast = searchParams.get("oblast") || "zakarpat";
  const cityId = searchParams.get("cityId") || "";
  const streetId = searchParams.get("streetId") || "";

  // MVP: one dataset (zakarpat). You can add more files later.
  const db: any = oblast === "zakarpat" ? (zakarpat as any) : (zakarpat as any);

  if (kind === "region") {
    const items = (regions as any[])
      .filter((r) => !q || norm(r.title).includes(q))
      .map((r) => ({ id: r.slug, title: r.title }));
    return NextResponse.json({ items });
  }

  if (kind === "city") {
    const items = db.cities
      .filter((c: any) => !q || norm(c.title).includes(q))
      .map((c: any) => ({ id: c.id, title: c.title }));
    return NextResponse.json({ items });
  }

  const city = db.cities.find((c: any) => c.id === cityId);
  if (!city) return NextResponse.json({ items: [] });

  if (kind === "street") {
    const items = city.streets
      .filter((s: any) => !q || norm(s.title).includes(q))
      .map((s: any) => ({ id: s.id, title: s.title }));
    return NextResponse.json({ items });
  }

  const street = city.streets.find((s: any) => s.id === streetId);
  if (!street) return NextResponse.json({ items: [] });

  if (kind === "house") {
    const items = street.houses
      .filter((h: any) => !q || norm(h.house).includes(q))
      .map((h: any) => ({ id: h.id, title: h.house, queue: h.queue }));
    return NextResponse.json({ items });
  }

  if (kind === "queue") {
    const queues = Object.keys(db.queues || {});
    const items = queues
      .filter((x) => !q || norm(x).includes(q))
      .map((x) => ({ id: x, title: x }));
    return NextResponse.json({ items });
  }

  return NextResponse.json({ items: [] });
}
