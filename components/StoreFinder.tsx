"use client";
import { useMemo, useState } from "react";
import type { Store } from "@/lib/catalog/types";

export default function StoreFinder({ stores }: { stores: Store[] }) {
  const [q, setQ] = useState("");
  const filtered = useMemo(() => {
    const needle = q.trim().toLowerCase();
    if (!needle) return stores;
    return stores.filter(
      (s) =>
        s.city.toLowerCase().includes(needle) ||
        s.name.toLowerCase().includes(needle) ||
        s.address.toLowerCase().includes(needle),
    );
  }, [stores, q]);

  return (
    <div>
      <label className="block">
        <span className="sr-only">Search stores by city</span>
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Search by city — e.g. Lahore, Karachi, Islamabad..."
          className="w-full rounded-full border border-border bg-surface px-4 py-2.5"
        />
      </label>
      {filtered.length === 0 ? (
        <p role="status" className="mt-8 rounded-xl bg-surface p-6 text-center text-muted">
          No stores found for “{q}”. Try another city, or contact us and we will connect you with the nearest partner.
        </p>
      ) : (
        <ul className="mt-6 grid gap-4 sm:grid-cols-2">
          {filtered.map((s) => (
            <li key={s.slug} className="rounded-xl border border-border bg-surface p-4">
              <p className="font-bold text-primary-dark">{s.name}</p>
              <p className="text-sm font-semibold text-primary-light">{s.city}</p>
              <p className="mt-1 text-sm text-muted">{s.address}</p>
              {s.phone && (
                <p className="mt-1 text-sm">
                  <a href={`tel:${s.phone.replace(/\s+/g, "")}`} className="font-semibold text-primary underline">
                    {s.phone}
                  </a>
                </p>
              )}
              {s.mapLink && (
                <a
                  href={s.mapLink}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-3 inline-block rounded-full bg-primary px-4 py-1.5 text-sm font-semibold text-surface"
                >
                  View on Map →
                </a>
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
