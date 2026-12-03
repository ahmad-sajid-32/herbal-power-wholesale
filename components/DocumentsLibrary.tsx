"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Check, Download, Eye, FileText, Search, SearchX, ShieldCheck } from "lucide-react";
import type { RegulatoryDocument } from "@/lib/catalog/types";
import copy from "@/data/documents.json";
import Reveal from "./Reveal";

/**
 * Regulatory Documents page (Prototype C): a deep-green compliance panel on
 * the left and the searchable document library on the right. Every row is
 * rendered from adapter data — the meta line only uses fields the document
 * actually carries (issuing body + PDF format), and rows without a file fall
 * back to an "available on request" note instead of dead links.
 */
export default function DocumentsLibrary({
  documents,
  heroImage,
}: {
  documents: RegulatoryDocument[];
  heroImage?: string;
}) {
  const [q, setQ] = useState("");

  const filtered = useMemo(() => {
    const needle = q.trim().toLowerCase();
    if (!needle) return documents;
    return documents.filter(
      (d) =>
        d.title.toLowerCase().includes(needle) ||
        d.issuingBody.toLowerCase().includes(needle) ||
        (d.description?.toLowerCase().includes(needle) ?? false),
    );
  }, [documents, q]);

  return (
    <div>
      {/* Banner */}
      <section className="page-hero relative overflow-hidden">
        {heroImage && (
          <div aria-hidden="true" className="img-fade-left pointer-events-none absolute inset-y-0 right-0 hidden w-[46%] sm:block lg:w-[42%]">
            <img src={heroImage} alt="" className="h-full w-full object-cover" />
            <div className="absolute inset-0 bg-primary/20" />
          </div>
        )}
        <div className="relative w-full px-4 py-10 sm:px-6 sm:py-12 lg:px-10 2xl:px-16">
          <Reveal>
            <h1 className="font-serif text-4xl font-bold text-cream sm:text-5xl">{copy.title}</h1>
            <div aria-hidden="true" className="mt-4 h-[3px] w-44 rounded-full bg-accent" />
            <p className="mt-4 max-w-2xl font-medium text-cream/85">{copy.subtitle}</p>
          </Reveal>
        </div>
      </section>

      {/* Body: compliance panel + document rows */}
      <section className="w-full px-4 py-8 sm:px-6 lg:px-10 lg:py-10 2xl:px-16">
        <div className="grid gap-8 lg:grid-cols-[380px_minmax(0,1fr)]">
          {/* LEFT: compliance panel */}
          <Reveal className="lg:sticky lg:top-6 lg:self-start">
            <aside className="trust-bg rounded-3xl p-6 text-surface sm:p-8">
              <span className="flex h-16 w-16 items-center justify-center rounded-full border-2 border-accent bg-surface/5">
                <ShieldCheck className="h-8 w-8 text-accent" aria-hidden="true" />
              </span>
              <h2 className="mt-5 font-serif text-3xl font-bold text-cream">{copy.panel.heading}</h2>
              <p className="mt-3 font-medium leading-relaxed text-cream/85">{copy.panel.text}</p>
              <ul className="mt-6 space-y-3.5">
                {copy.panel.items.map((item) => (
                  <li key={item} className="flex items-center gap-3 font-semibold text-cream">
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-accent">
                      <Check className="h-4 w-4 text-primary-dark" strokeWidth={3} aria-hidden="true" />
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
              <Link
                href={copy.panel.ctaHref}
                className="mt-8 flex w-full items-center justify-center rounded-full bg-accent px-6 py-3 text-sm font-bold text-primary-dark transition hover:bg-accent-dark"
              >
                {copy.panel.ctaLabel}
              </Link>
            </aside>
          </Reveal>

          {/* RIGHT: searchable document rows */}
          <div className="min-w-0">
            <div className="flex flex-wrap items-end justify-between gap-3">
              <h2 className="font-serif text-2xl font-bold text-primary-dark sm:text-3xl">{copy.list.heading}</h2>
              <p role="status" className="text-sm font-semibold text-muted">
                {filtered.length} {filtered.length === 1 ? "document" : "documents"}
              </p>
            </div>

            <form role="search" onSubmit={(e) => e.preventDefault()} className="mt-5">
              <label className="flex items-center gap-2 rounded-full border border-border bg-surface px-4 py-1.5 shadow-sm transition focus-within:border-primary">
                <Search className="h-5 w-5 shrink-0 text-muted" aria-hidden="true" />
                <span className="sr-only">{copy.list.searchLabel}</span>
                <input
                  value={q}
                  onChange={(e) => setQ(e.target.value)}
                  placeholder={copy.list.searchPlaceholder}
                  className="w-full min-w-0 bg-transparent px-1 py-2 text-foreground outline-none placeholder:text-muted"
                />
              </label>
            </form>

            {filtered.length === 0 ? (
              <div className="mt-6 flex flex-col items-center rounded-3xl border border-border bg-surface px-6 py-12 text-center">
                <span className="flex h-14 w-14 items-center justify-center rounded-full bg-primary-soft">
                  <SearchX className="h-7 w-7 text-primary" aria-hidden="true" />
                </span>
                <p className="mt-4 font-serif text-xl font-bold text-primary-dark">{copy.list.emptyHeading}</p>
                <p className="mt-1.5 max-w-sm text-sm text-muted">{copy.list.emptyText}</p>
                <button
                  type="button"
                  onClick={() => setQ("")}
                  className="mt-5 rounded-full bg-primary px-5 py-2.5 text-sm font-bold text-surface transition hover:bg-primary-light"
                >
                  {copy.list.clearLabel}
                </button>
              </div>
            ) : (
              <ul className="mt-6 space-y-4">
                {filtered.map((d, idx) => (
                  <li key={d.slug}>
                    <Reveal delay={idx * 70}>
                      <article className="flex flex-col gap-4 rounded-3xl border border-border bg-surface p-5 transition duration-300 hover:border-primary hover:shadow-md sm:flex-row sm:items-center sm:p-6">
                        <div className="flex min-w-0 flex-1 items-start gap-4">
                          <span className="flex h-16 w-14 shrink-0 flex-col items-center justify-center gap-0.5 rounded-xl border border-border bg-cream">
                            <FileText className="h-6 w-6 text-primary" aria-hidden="true" />
                            <span className="text-[10px] font-extrabold tracking-widest text-accent-dark">
                              {copy.list.formatLabel}
                            </span>
                          </span>
                          <div className="min-w-0">
                            <h3 className="font-bold text-primary-dark">{d.title}</h3>
                            {d.description ? (
                              <p className="mt-1 text-sm leading-relaxed text-foreground/80">{d.description}</p>
                            ) : null}
                            <p className="mt-1.5 text-sm text-muted">
                              {d.issuingBody} · {copy.list.formatLabel}
                            </p>
                          </div>
                        </div>
                        {d.pdf ? (
                          <div className="flex shrink-0 gap-2 pl-[4.5rem] sm:pl-0">
                            <a
                              href={d.pdf}
                              target="_blank"
                              rel="noreferrer"
                              className="inline-flex items-center gap-1.5 rounded-full border border-primary px-4 py-2 text-sm font-semibold text-primary transition hover:bg-primary-soft"
                            >
                              <Eye className="h-4 w-4" aria-hidden="true" />
                              {copy.list.viewLabel}
                            </a>
                            <a
                              href={d.pdf}
                              download
                              className="inline-flex items-center gap-1.5 rounded-full bg-accent px-4 py-2 text-sm font-bold text-primary-dark transition hover:bg-accent-dark"
                            >
                              <Download className="h-4 w-4" aria-hidden="true" />
                              {copy.list.downloadLabel}
                            </a>
                          </div>
                        ) : (
                          <span className="shrink-0 pl-[4.5rem] text-sm text-muted sm:pl-0">{copy.list.onRequest}</span>
                        )}
                      </article>
                    </Reveal>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
