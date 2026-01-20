"use client";

import { useEffect, useMemo, useState } from "react";

type Item = { id: string; title: string; [k: string]: any };

export function Autocomplete({
  label,
  placeholder,
  fetchUrl,
  onPick,
}: {
  label: string;
  placeholder: string;
  fetchUrl: (q: string) => string;
  onPick: (item: Item) => void;
}) {
  const [q, setQ] = useState("");
  const [items, setItems] = useState<Item[]>([]);
  const [open, setOpen] = useState(false);

  const url = useMemo(() => fetchUrl(q), [q, fetchUrl]);

  useEffect(() => {
    const ctrl = new AbortController();
    const t = setTimeout(async () => {
      try {
        const res = await fetch(url, { signal: ctrl.signal });
        const data = await res.json();
        setItems(data.items || []);
      } catch {
        // ignore
      }
    }, 200);

    return () => {
      clearTimeout(t);
      ctrl.abort();
    };
  }, [url]);

  return (
    <div className="w-full">
      <label className="mb-2 block text-sm text-white/80">{label}</label>

      <div className="relative">
        <input
          value={q}
          onChange={(e) => {
            setQ(e.target.value);
            setOpen(true);
          }}
          onFocus={() => setOpen(true)}
          placeholder={placeholder}
          className="w-full rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-sm outline-none focus:border-white/30"
          aria-label={label}
          role="combobox"
          aria-expanded={open}
          aria-controls="ac-list"
        />

        {open && items.length > 0 && (
          <div
            id="ac-list"
            role="listbox"
            className="absolute z-50 mt-2 max-h-64 w-full overflow-auto rounded-xl border border-white/10 bg-black/95 shadow-xl"
          >
            {items.map((it) => (
              <button
                key={it.id}
                type="button"
                role="option"
                className="block w-full px-4 py-3 text-left text-sm text-white/90 hover:bg-white/10"
                onClick={() => {
                  onPick(it);
                  setQ(it.title);
                  setOpen(false);
                }}
              >
                {it.title}
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
