"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { Autocomplete } from "@/components/Autocomplete";

export default function HomeClient() {
  const r = useRouter();
  const [oblast, setOblast] = useState<{ id: string; title: string } | null>({
    id: "zakarpat",
    title: "Закарпатська обл.",
  });

  return (
    <div className="grid gap-4">
      <Autocomplete
        label="Область"
        placeholder="Наприклад: Закарпатська"
        fetchUrl={(q) => `/api/search?kind=region&q=${encodeURIComponent(q)}`}
        onPick={(it) => {
          setOblast({ id: it.id, title: it.title });
        }}
      />

      <Autocomplete
        label="Населений пункт"
        placeholder="Почніть вводити назву"
        fetchUrl={(q) => `/api/search?kind=city&oblast=${oblast?.id ?? "zakarpat"}&q=${encodeURIComponent(q)}`}
        onPick={(it) => {
          r.push(`/${oblast?.id ?? "zakarpat"}/select/${it.id}`);
        }}
      />
    </div>
  );
}
