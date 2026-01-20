"use client";

import { useRouter } from "next/navigation";
import { Autocomplete } from "@/components/Autocomplete";

export default function HouseClient({
  oblast,
  cityId,
  streetId,
}: {
  oblast: string;
  cityId: string;
  streetId: string;
}) {
  const r = useRouter();

  return (
    <Autocomplete
      label="Будинок"
      placeholder="Наприклад: 1"
      fetchUrl={(q) =>
        `/api/search?kind=house&oblast=${encodeURIComponent(oblast)}&cityId=${encodeURIComponent(cityId)}&streetId=${encodeURIComponent(
          streetId
        )}&q=${encodeURIComponent(q)}`
      }
      onPick={(it) => r.push(`/${oblast}/grafik/${cityId}/${streetId}/${it.id}`)}
    />
  );
}
