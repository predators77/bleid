"use client";

import { useRouter } from "next/navigation";
import { Autocomplete } from "@/components/Autocomplete";

export default function StreetClient({ oblast, cityId }: { oblast: string; cityId: string }) {
  const r = useRouter();

  return (
    <Autocomplete
      label="Вулиця"
      placeholder="Наприклад: Головна"
      fetchUrl={(q) =>
        `/api/search?kind=street&oblast=${encodeURIComponent(oblast)}&cityId=${encodeURIComponent(cityId)}&q=${encodeURIComponent(q)}`
      }
      onPick={(it) => r.push(`/${oblast}/select/${cityId}/${it.id}`)}
    />
  );
}
