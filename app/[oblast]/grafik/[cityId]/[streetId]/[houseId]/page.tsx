import zakarpat from "@/data/places.zakarpat.json";
import type { Slot } from "@/lib/time";
import GrafikClient from "./ui/GrafikClient";

function findHouse(db: any, cityId: string, streetId: string, houseId: string) {
  const city = db.cities.find((c: any) => c.id === cityId);
  const street = city?.streets.find((s: any) => s.id === streetId);
  const house = street?.houses.find((h: any) => h.id === houseId);
  return { city, street, house };
}

export default function Page({ params }: { params: { oblast: string; cityId: string; streetId: string; houseId: string } }) {
  const db: any = zakarpat;
  const { city, street, house } = findHouse(db, params.cityId, params.streetId, params.houseId);

  if (!house) {
    return (
      <main className="mx-auto max-w-3xl px-4 py-10">
        <h1 className="text-xl font-semibold">Немає даних по цій адресі</h1>
        <p className="mt-2 text-white/70">Додай будинок у файл data/places.zakarpat.json або підключи імпорт.</p>
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-3xl px-4 py-10">
      <h1 className="text-2xl font-semibold">
        Графік: {city?.title}, {street?.title} {house.house}
      </h1>

      <div className="mt-3 text-sm text-white/70">
        Черга: <span className="font-semibold text-white/90">{house.queue}</span>
      </div>

      <div className="mt-8">
        <GrafikClient today={house.today as Slot[]} tomorrow={house.tomorrow as Slot[]} />
      </div>

      <div className="mt-10 text-xs text-white/50">
        Позначення: <span className="text-white/80">ON</span> — світло є, <span className="text-white/80">OFF</span> — світла немає.
      </div>
    </main>
  );
}
