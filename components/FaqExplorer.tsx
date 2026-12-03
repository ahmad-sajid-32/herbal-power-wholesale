"use client";
import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, Search, SearchX } from "lucide-react";
import copy from "@/data/faqs.json";
import type { Faq } from "@/lib/catalog/types";
import FaqAccordion from "@/components/FaqAccordion";
import Reveal from "@/components/Reveal";

/**
 * The /faqs page body: page-hero banner with a live search pill (same pattern
 * as Find a Store), the shared FaqAccordion filtered by question + answer
 * text, a results count, an empty state, and a closing contact strip.
 * FAQ content itself comes from the catalog adapter — this file holds only
 * the page copy (data/faqs.json).
 */
export default function FaqExplorer({ faqs }: { faqs: Faq[] }) {
  const [q, setQ] = useState("");

  const filtered = useMemo(() => {
    const needle = q.trim().toLowerCase();
    if (!needle) return faqs;
    return faqs.filter(
      (f) => f.question.toLowerCase().includes(needle) || f.answer.toLowerCase().includes(needle),
    );
  }, [faqs, q]);

  return (
    <div>
      {/* Banner: title, subtitle and the live search bar */}
      <section className="page-hero">
        <div className="w-full px-4 py-10 sm:px-6 sm:py-12 lg:px-10 2xl:px-16">
          <Reveal>
            <h1 className="font-serif text-4xl font-bold text-cream sm:text-5xl">{copy.title}</h1>
            <div aria-hidden="true" className="mt-4 h-[3px] w-44 rounded-full bg-accent" />
            <p className="mt-4 max-w-2xl font-medium text-cream/85">{copy.subtitle}</p>
            <form
              role="search"
              onSubmit={(e) => e.preventDefault()}
              className="mt-7 flex max-w-2xl items-center gap-1.5 rounded-full bg-surface p-1.5 shadow-lg sm:gap-2 sm:p-2"
            >
              <Search className="ml-2 h-5 w-5 shrink-0 text-muted" aria-hidden="true" />
              <label className="min-w-0 flex-1">
                <span className="sr-only">{copy.searchLabel}</span>
                <input
                  value={q}
                  onChange={(e) => setQ(e.target.value)}
                  placeholder={copy.searchPlaceholder}
                  className="w-full min-w-0 bg-transparent px-1 py-2 text-foreground outline-none placeholder:text-muted"
                />
              </label>
              <button
                type="submit"
                className="inline-flex shrink-0 items-center gap-2 rounded-full bg-accent px-4 py-2.5 text-sm font-bold text-primary-dark transition hover:bg-accent-dark sm:px-6"
              >
                <Search className="h-4 w-4" aria-hidden="true" />
                {copy.searchButton}
              </button>
            </form>
          </Reveal>
        </div>
      </section>

      {/* Body: count + accordion / empty state + contact strip */}
      <section className="w-full px-4 py-8 sm:px-6 lg:px-10 lg:py-10 2xl:px-16">
        <div className="mx-auto max-w-4xl">
          <p role="status" className="text-sm font-semibold text-muted">
            {copy.showingLabel} {filtered.length} {copy.ofLabel} {faqs.length}{" "}
            {faqs.length === 1 ? copy.countLabel.one : copy.countLabel.other}
          </p>

          {filtered.length === 0 ? (
            <div className="mt-4 flex flex-col items-center rounded-3xl border border-border bg-surface px-6 py-12 text-center">
              <span className="flex h-14 w-14 items-center justify-center rounded-full bg-accent-soft">
                <SearchX className="h-7 w-7 text-accent-dark" aria-hidden="true" />
              </span>
              <h2 className="mt-4 text-lg font-bold text-primary-dark">{copy.emptyHeading}</h2>
              <p className="mt-1.5 max-w-md text-muted">{copy.emptyText}</p>
              <button
                type="button"
                onClick={() => setQ("")}
                className="mt-5 rounded-full bg-primary px-6 py-2.5 text-sm font-bold text-surface transition hover:bg-primary-light"
              >
                {copy.clearLabel}
              </button>
            </div>
          ) : (
            <Reveal delay={80}>
              <div className="mt-4">
                <FaqAccordion faqs={filtered} />
              </div>
            </Reveal>
          )}

          {/* Contact strip — this page only (removed from the home section) */}
          <Reveal delay={120}>
            <div className="mt-10 flex flex-col items-start gap-4 rounded-3xl border border-border bg-surface p-6 shadow-sm sm:flex-row sm:items-center sm:justify-between sm:p-7">
              <div>
                <h2 className="text-lg font-bold text-primary-dark">{copy.contactStrip.heading}</h2>
                <p className="mt-1 text-muted">{copy.contactStrip.text}</p>
              </div>
              <Link
                href={copy.contactStrip.ctaHref}
                className="group inline-flex shrink-0 items-center gap-2 rounded-full bg-accent px-6 py-2.5 font-bold text-primary-dark shadow-md transition duration-300 hover:bg-accent-dark hover:shadow-lg"
              >
                {copy.contactStrip.ctaLabel}
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
