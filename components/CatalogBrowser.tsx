"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpDown, PackageSearch, Phone, Search } from "lucide-react";
import type { Category, Product } from "@/lib/catalog/types";
import CategoryNav, { type CategoryNavItem } from "./CategoryNav";
import ProductCard from "./ProductCard";
import Reveal from "./Reveal";

type SortKey = "featured" | "name-asc" | "name-desc" | "price-asc" | "price-desc";

/** Same slug rule the seed adapter uses to build category slugs. */
const slugify = (name: string) => name.toLowerCase().replace(/\s+/g, "-");

/** Deep-green sidebar card: bulk-pricing help, phone from site config. */
function HelpCard({ phone }: { phone: string }) {
  return (
    <div className="rounded-3xl bg-primary p-5 shadow-sm">
      <h2 className="text-lg font-bold text-surface">Need bulk pricing?</h2>
      <p className="mt-1 text-sm text-cream/80">Talk to our team</p>
      <a
        href={`tel:${phone.replace(/\s+/g, "")}`}
        className="mt-3 inline-flex items-center gap-2 font-semibold text-cream transition hover:text-accent"
      >
        <Phone className="h-4 w-4 text-accent" aria-hidden="true" />
        {phone}
      </a>
      <div>
        <Link
          href="/contact"
          className="mt-4 inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2.5 text-sm font-bold text-primary-dark transition hover:bg-accent-dark"
        >
          Contact Us
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>
    </div>
  );
}

/**
 * Products catalog (Prototype A — sidebar catalog): deep-green banner with
 * the live search, a sticky category sidebar on desktop (scrollable pills on
 * mobile), a working sort control, and the product grid. Query, category and
 * sort state live here together; CategoryNav only renders the selection UI.
 */
export default function CatalogBrowser({
  products,
  categories,
  phone,
  initialQuery = "",
}: {
  products: Product[];
  categories: Category[];
  phone: string;
  initialQuery?: string;
}) {
  const [q, setQ] = useState(initialQuery);
  const [cat, setCat] = useState("all");
  const [sort, setSort] = useState<SortKey>("featured");

  const items: CategoryNavItem[] = useMemo(
    () => [
      { key: "all", label: "All Products", count: products.length },
      ...categories.map((c) => ({
        key: c.slug,
        label: c.name,
        count: products.filter((p) => p.category === c.name).length,
      })),
    ],
    [products, categories],
  );

  const visible = useMemo(() => {
    const needle = q.trim().toLowerCase();
    const filtered = products.filter((p) => {
      if (cat !== "all" && slugify(p.category) !== cat) return false;
      if (!needle) return true;
      return (
        p.name.toLowerCase().includes(needle) ||
        (p.urduName ?? "").toLowerCase().includes(needle) ||
        p.category.toLowerCase().includes(needle) ||
        p.shortBenefit.toLowerCase().includes(needle)
      );
    });
    const sorted = [...filtered];
    switch (sort) {
      case "name-asc":
        sorted.sort((a, b) => a.name.localeCompare(b.name));
        break;
      case "name-desc":
        sorted.sort((a, b) => b.name.localeCompare(a.name));
        break;
      case "price-asc":
        sorted.sort((a, b) => a.price - b.price);
        break;
      case "price-desc":
        sorted.sort((a, b) => b.price - a.price);
        break;
    }
    return sorted;
  }, [products, q, cat, sort]);

  const clearFilters = () => {
    setQ("");
    setCat("all");
    setSort("featured");
  };

  return (
    <div>
      {/* Banner: title, subtitle and the live search bar */}
      <section className="page-hero">
        <div className="w-full px-4 py-10 sm:px-6 sm:py-12 lg:px-10 2xl:px-16">
          <Reveal>
            <h1 className="font-serif text-4xl font-bold text-cream sm:text-5xl">Our Products</h1>
            <div aria-hidden="true" className="mt-4 h-[3px] w-44 rounded-full bg-accent" />
            <p className="mt-4 max-w-2xl font-medium text-cream/85">
              Wholesale herbal products for practitioners, pharmacies &amp; stores
            </p>
            <form
              role="search"
              onSubmit={(e) => e.preventDefault()}
              className="mt-7 flex items-center gap-1.5 rounded-full bg-surface p-1.5 shadow-lg sm:gap-2 sm:p-2"
            >
              <Search className="ml-2 h-5 w-5 shrink-0 text-muted" aria-hidden="true" />
              <label className="min-w-0 flex-1">
                <span className="sr-only">Search products</span>
                <input
                  value={q}
                  onChange={(e) => setQ(e.target.value)}
                  placeholder="Search products, ingredients, SKUs..."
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

      {/* Body: sidebar + catalog */}
      <div className="w-full px-4 py-8 sm:px-6 lg:px-10 lg:py-10 2xl:px-16">
        <div className="grid gap-8 lg:grid-cols-[280px_minmax(0,1fr)]">
          <aside className="hidden lg:block">
            <div className="sticky top-6 space-y-5 self-start">
              <CategoryNav variant="sidebar" items={items} value={cat} onChange={setCat} />
              <HelpCard phone={phone} />
            </div>
          </aside>

          <div className="min-w-0">
            <CategoryNav variant="pills" items={items} value={cat} onChange={setCat} />

            {/* Toolbar: live result count + sort */}
            <div className="flex flex-wrap items-center justify-between gap-3">
              <p role="status" className="text-sm font-medium text-muted">
                Showing <span className="font-bold text-primary-dark">{visible.length}</span> of{" "}
                {products.length} products
              </p>
              <label className="inline-flex items-center gap-2 text-sm text-muted">
                <ArrowUpDown className="h-4 w-4" aria-hidden="true" />
                <span className="sr-only">Sort products</span>
                <select
                  value={sort}
                  onChange={(e) => setSort(e.target.value as SortKey)}
                  className="rounded-full border border-border bg-surface px-4 py-2 text-sm font-medium text-foreground shadow-sm"
                >
                  <option value="featured">Sort: Featured</option>
                  <option value="name-asc">Name A–Z</option>
                  <option value="name-desc">Name Z–A</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                </select>
              </label>
            </div>

            {visible.length === 0 ? (
              <div className="mt-6 rounded-3xl border border-border bg-surface px-6 py-14 text-center shadow-sm">
                <PackageSearch className="mx-auto h-12 w-12 text-muted" aria-hidden="true" />
                <p className="mt-4 text-lg font-semibold text-primary-dark">
                  No products match your filters
                </p>
                <p className="mx-auto mt-1 max-w-md text-sm text-muted">
                  Try a different search term or category.
                </p>
                <button
                  type="button"
                  onClick={clearFilters}
                  className="mt-5 rounded-full bg-primary px-5 py-2.5 text-sm font-bold text-surface transition hover:bg-primary-dark"
                >
                  Clear filters
                </button>
              </div>
            ) : (
              <div className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                {visible.map((p, idx) => (
                  <Reveal key={p.slug} delay={(idx % 3) * 80} className="flex">
                    <ProductCard product={p} index={idx} />
                  </Reveal>
                ))}
              </div>
            )}

            {/* Mobile/tablet: help card below the grid (sidebar is desktop-only) */}
            <div className="mt-8 lg:hidden">
              <HelpCard phone={phone} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
