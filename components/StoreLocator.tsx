"use client";
import { useMemo, useState } from "react";
import { ArrowRight, Clock, MapPin, MapPinOff, Phone, Search, SearchX } from "lucide-react";
import type { Store } from "@/lib/catalog/types";
import Reveal from "@/components/Reveal";

const telHref = (phone: string) => `tel:${phone.replace(/\s+/g, "")}`;

function DirectionsAction({ store, onDark = false }: { store: Store; onDark?: boolean }) {
  if (store.mapUrl) {
    return (
      <a
        href={store.mapUrl}
        target="_blank"
        rel="noreferrer"
        onClick={(e) => e.stopPropagation()}
        className="group inline-flex items-center gap-1.5 text-sm font-bold text-accent-dark transition hover:text-primary"
      >
        Get Directions
        <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
      </a>
    );
  }
  return (
    <span
      aria-disabled="true"
      className={`inline-flex cursor-not-allowed items-center gap-1.5 text-sm font-semibold ${
        onDark ? "text-cream/60" : "text-muted"
      }`}
    >
      <MapPinOff className="h-4 w-4" aria-hidden="true" />
      Location link coming soon
    </span>
  );
}

export default function StoreLocator({ stores, heroImage }: { stores: Store[]; heroImage: string }) {
  const [q, setQ] = useState("");
  const [selectedSlug, setSelectedSlug] = useState<string>(stores[0]?.slug ?? "");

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

  // The map always has something sensible to show: the selected store when it
  // is in the current results, otherwise the first result, otherwise (empty
  // search) the first store overall.
  const selected = filtered.find((s) => s.slug === selectedSlug) ?? filtered[0] ?? stores[0];

  const osmSrc = selected?.coordinates
    ? `https://www.openstreetmap.org/export/embed.html?bbox=${selected.coordinates.lng - 0.01},${selected.coordinates.lat - 0.007},${selected.coordinates.lng + 0.01},${selected.coordinates.lat + 0.007}&layer=mapnik&marker=${selected.coordinates.lat},${selected.coordinates.lng}`
    : null;

  return (
    <div>
      {/* Banner: title, subtitle and the live search bar */}
      <section className="page-hero relative overflow-hidden">
        {/* Storefront image on the right, dissolving into the green on its left edge */}
        <div aria-hidden="true" className="img-fade-left pointer-events-none absolute inset-y-0 right-0 hidden w-[46%] sm:block lg:w-[42%]">
          <img src={heroImage} alt="" className="h-full w-full object-cover" />
          <div className="absolute inset-0 bg-primary/20" />
        </div>
        <div className="relative w-full px-4 py-10 sm:px-6 sm:py-12 lg:px-10 2xl:px-16">
          <Reveal>
            <h1 className="font-serif text-4xl font-bold text-cream sm:text-5xl">Find a Store</h1>
            <div aria-hidden="true" className="mt-4 h-[3px] w-44 rounded-full bg-accent" />
            <p className="mt-4 max-w-2xl font-medium text-cream/85">
              Partner stores across Pakistan — search by city or store name, pick a store to see it on the map.
              Retail customers can buy from these stores; practitioners and stores order wholesale through the
              Practitioner Portal.
            </p>
            <form
              role="search"
              onSubmit={(e) => e.preventDefault()}
              className="mt-7 flex max-w-2xl items-center gap-1.5 rounded-full bg-surface p-1.5 shadow-lg sm:gap-2 sm:p-2"
            >
              <Search className="ml-2 h-5 w-5 shrink-0 text-muted" aria-hidden="true" />
              <label className="min-w-0 flex-1">
                <span className="sr-only">Search stores by city, name or address</span>
                <input
                  value={q}
                  onChange={(e) => setQ(e.target.value)}
                  placeholder="Search by city or store name..."
                  className="w-full min-w-0 bg-transparent px-1 py-2 text-foreground outline-none placeholder:text-muted"
                />
              </label>
              <button
                type="submit"
                className="inline-flex shrink-0 items-center gap-2 rounded-full bg-accent px-4 py-2.5 text-sm font-bold text-primary-dark transition hover:bg-accent-dark sm:px-6"
              >
                <Search className="h-4 w-4" aria-hidden="true" />
                Search
              </button>
            </form>
          </Reveal>
        </div>
      </section>

      {/* Body: store list + map panel */}
      <section className="w-full px-4 py-8 sm:px-6 lg:px-10 lg:py-10 2xl:px-16">
        <div className="grid gap-6 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
          {/* LEFT: results list */}
          <div className="min-w-0">
            <p role="status" className="text-sm font-semibold text-muted">
              Showing {filtered.length} of {stores.length} stores
            </p>
            {filtered.length === 0 ? (
              <div className="mt-4 flex flex-col items-center rounded-3xl border border-border bg-surface px-6 py-12 text-center">
                <span className="rounded-full bg-primary-soft p-4">
                  <SearchX className="h-8 w-8 text-primary" aria-hidden="true" />
                </span>
                <p className="mt-4 text-lg font-bold text-primary-dark">No stores match “{q}”</p>
                <p className="mt-1 max-w-sm text-sm text-muted">
                  Try another city or store name — or contact us and we will connect you with the nearest partner.
                </p>
                <button
                  type="button"
                  onClick={() => setQ("")}
                  className="mt-5 rounded-full bg-primary px-5 py-2.5 text-sm font-bold text-surface transition hover:bg-primary-light"
                >
                  Clear search
                </button>
              </div>
            ) : (
              <ul className="mt-4 grid gap-4 lg:max-h-[600px] lg:overflow-y-auto lg:pr-1.5">
                {filtered.map((s) => {
                  const isSelected = selected?.slug === s.slug;
                  return (
                    <li
                      key={s.slug}
                      onClick={() => setSelectedSlug(s.slug)}
                      className={`cursor-pointer rounded-3xl border p-5 transition duration-300 ${
                        isSelected
                          ? "border-primary bg-primary-soft/50 shadow-md"
                          : "border-border bg-surface hover:border-primary hover:shadow-md"
                      }`}
                    >
                      <div className="flex items-start gap-4">
                        <span className="shrink-0 rounded-full bg-accent-soft p-3">
                          <MapPin className="h-6 w-6 text-accent-dark" aria-hidden="true" />
                        </span>
                        <div className="min-w-0 flex-1">
                          <div className="flex flex-wrap items-center gap-2">
                            <button
                              type="button"
                              onClick={() => setSelectedSlug(s.slug)}
                              className="text-left text-base font-bold text-primary-dark"
                            >
                              {s.name}
                            </button>
                            <span className="rounded-full bg-primary-soft px-2.5 py-0.5 text-xs font-bold text-primary">
                              {s.city}
                            </span>
                          </div>
                          <p className="mt-2 flex items-start gap-1.5 text-sm text-muted">
                            <MapPin className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                            {s.address}
                          </p>
                          <p className="mt-1.5 flex items-center gap-1.5 text-sm">
                            <Phone className="h-4 w-4 shrink-0 text-muted" aria-hidden="true" />
                            <a
                              href={telHref(s.phone)}
                              onClick={(e) => e.stopPropagation()}
                              className="font-semibold text-primary underline"
                            >
                              {s.phone}
                            </a>
                          </p>
                          {s.hours && (
                            <p className="mt-1.5 flex items-center gap-1.5 text-sm text-muted">
                              <Clock className="h-4 w-4 shrink-0" aria-hidden="true" />
                              {s.hours}
                            </p>
                          )}
                          <div className="mt-3">
                            <DirectionsAction store={s} />
                          </div>
                        </div>
                      </div>
                    </li>
                  );
                })}
              </ul>
            )}
          </div>

          {/* RIGHT: map panel / fallback panel */}
          <div className="min-w-0 lg:sticky lg:top-6 lg:self-start">
            {selected && osmSrc ? (
              <div className="relative h-[320px] overflow-hidden rounded-3xl border border-border shadow-sm lg:h-auto lg:min-h-[420px]">
                <iframe
                  key={selected.slug}
                  src={osmSrc}
                  title={`Map showing the location of ${selected.name}`}
                  loading="lazy"
                  className="absolute inset-0 h-full w-full border-0"
                />
                <div className="absolute inset-x-4 bottom-4 rounded-2xl bg-surface/95 p-4 shadow-lg backdrop-blur sm:inset-x-auto sm:left-4 sm:max-w-xs">
                  <p className="font-bold text-primary-dark">{selected.name}</p>
                  <p className="mt-0.5 text-sm text-muted">{selected.address}</p>
                  <div className="mt-2">
                    <DirectionsAction store={selected} />
                  </div>
                </div>
              </div>
            ) : selected ? (
              <div className="trust-bg flex min-h-[320px] flex-col items-center justify-center rounded-3xl px-6 py-12 text-center lg:min-h-[420px]">
                <span className="rounded-full border-2 border-accent p-4">
                  <MapPin className="h-10 w-10 text-accent" aria-hidden="true" />
                </span>
                <p className="mt-5 font-serif text-2xl font-bold text-cream">{selected.name}</p>
                <p className="mt-2 max-w-sm font-medium text-cream/85">{selected.address}</p>
                <p className="mt-3 max-w-sm text-sm text-cream/70">
                  Map location isn&rsquo;t available for this store yet.
                </p>
                <a
                  href={telHref(selected.phone)}
                  className="mt-6 inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-bold text-primary-dark transition hover:bg-accent-dark"
                >
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  Call Store
                </a>
              </div>
            ) : null}
          </div>
        </div>
      </section>
    </div>
  );
}
