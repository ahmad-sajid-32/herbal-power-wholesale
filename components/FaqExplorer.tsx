"use client";
import { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  CirclePlay,
  Clock,
  FileText,
  LayoutGrid,
  MessageCircle,
  Phone,
  Search,
  SearchX,
  type LucideIcon,
} from "lucide-react";
import copy from "@/data/faqs.json";
import type { Faq, SiteConfig } from "@/lib/catalog/types";
import FaqAccordion from "@/components/FaqAccordion";
import Reveal from "@/components/Reveal";

const telHref = (phone: string) => `tel:${phone.replace(/\s+/g, "")}`;

const quickLinkIcons: Record<string, LucideIcon> = {
  grid: LayoutGrid,
  file: FileText,
  play: CirclePlay,
};

interface FaqExplorerProps {
  faqs: Faq[];
  heroImage?: string;
  phone: SiteConfig["phone"];
  hours: SiteConfig["hours"];
  whatsappUrl?: string;
}

/**
 * The /faqs page body: page-hero banner (with the shared fade-left hero
 * image, same treatment as Find a Store) holding a live search pill, then a
 * two-column body — the shared FaqAccordion filtered by question + answer
 * text on the left, and a rail on the right: Popular Topics chips (each
 * chip's term is a real search string that matches at least one FAQ;
 * clicking sets the search, clicking the active chip clears it), a
 * Talk to Our Team card (config phone / WhatsApp / hours), and Quick Links
 * rows styled like the home page's rail cards. FAQ content itself comes
 * from the catalog adapter — this file holds only the page copy
 * (data/faqs.json).
 */
export default function FaqExplorer({ faqs, heroImage, phone, hours, whatsappUrl }: FaqExplorerProps) {
  const [q, setQ] = useState("");

  const filtered = useMemo(() => {
    const needle = q.trim().toLowerCase();
    if (!needle) return faqs;
    return faqs.filter(
      (f) => f.question.toLowerCase().includes(needle) || f.answer.toLowerCase().includes(needle),
    );
  }, [faqs, q]);

  const activeTopic = copy.topics.items.find((t) => t.term === q.trim().toLowerCase());

  return (
    <div>
      {/* Banner: title, subtitle, live search bar and the fade-left hero image */}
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

      {/* Body: accordion column + right rail */}
      <section className="w-full px-4 py-8 sm:px-6 lg:px-10 lg:py-10 2xl:px-16">
        <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_320px]">
          {/* LEFT: count + accordion / empty state + contact strip */}
          <div className="min-w-0">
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

          {/* RIGHT: rail (stacks below the accordion on mobile) */}
          <div className="flex min-w-0 flex-col gap-5 lg:sticky lg:top-6 lg:self-start">
            {/* Popular Topics — chips drive the same search state */}
            <Reveal>
              <div className="rounded-3xl border border-border bg-surface p-5 shadow-sm sm:p-6">
                <h2 className="font-bold text-primary-dark">{copy.topics.heading}</h2>
                <div className="mt-4 flex flex-wrap gap-2">
                  {copy.topics.items.map((topic) => {
                    const isActive = activeTopic?.term === topic.term;
                    return (
                      <button
                        key={topic.term}
                        type="button"
                        aria-pressed={isActive}
                        onClick={() => setQ(isActive ? "" : topic.term)}
                        className={`rounded-full px-4 py-2 text-sm font-semibold transition duration-300 ${
                          isActive
                            ? "bg-primary text-surface shadow-md"
                            : "bg-primary-soft text-primary hover:bg-primary hover:text-surface"
                        }`}
                      >
                        {topic.label}
                      </button>
                    );
                  })}
                </div>
              </div>
            </Reveal>

            {/* Talk to Our Team — config phone / WhatsApp / hours */}
            <Reveal delay={90}>
              <div className="rounded-3xl border border-border bg-surface p-5 shadow-sm sm:p-6">
                <h2 className="font-bold text-primary-dark">{copy.team.heading}</h2>
                <p className="mt-1.5 text-sm leading-relaxed text-muted">{copy.team.text}</p>
                <a
                  href={telHref(phone)}
                  className="mt-4 flex items-center gap-3 font-semibold text-primary-dark transition hover:text-primary"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-accent-soft">
                    <Phone className="h-5 w-5 text-accent-dark" aria-hidden="true" />
                  </span>
                  <span>
                    <span className="block text-xs font-semibold uppercase tracking-wide text-muted">
                      {copy.team.phoneLabel}
                    </span>
                    {phone}
                  </span>
                </a>
                {whatsappUrl && (
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="group mt-4 inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-bold text-surface transition duration-300 hover:bg-primary-light hover:shadow-md"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    {copy.team.whatsappLabel}
                    <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
                  </a>
                )}
                <p className="mt-4 flex items-center gap-1.5 text-sm text-muted">
                  <Clock className="h-4 w-4 shrink-0" aria-hidden="true" />
                  {copy.team.hoursLabel}: {hours}
                </p>
              </div>
            </Reveal>

            {/* Quick Links — same card styling as the home page rail */}
            <Reveal delay={180}>
              <div>
                <h2 className="px-1 font-bold text-primary-dark">{copy.quickLinks.heading}</h2>
                <div className="mt-3 flex flex-col gap-4">
                  {copy.quickLinks.items.map((item) => {
                    const Icon = quickLinkIcons[item.icon] ?? LayoutGrid;
                    return (
                      <article
                        key={item.href}
                        className="flex items-start gap-4 rounded-2xl border border-border bg-surface p-4 shadow-sm transition duration-300 hover:-translate-y-0.5 hover:border-primary hover:shadow-lg sm:p-5"
                      >
                        <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary-soft">
                          <Icon className="h-6 w-6 text-primary" aria-hidden="true" />
                        </span>
                        <div className="min-w-0">
                          <h3 className="text-base font-bold text-primary sm:text-lg">{item.title}</h3>
                          <p className="mt-0.5 text-sm leading-relaxed text-muted">{item.text}</p>
                          <Link
                            href={item.href}
                            className="group mt-2 inline-flex items-center gap-1.5 rounded-full bg-primary px-4 py-1.5 text-sm font-semibold text-surface transition duration-300 hover:bg-primary-light hover:shadow-md"
                          >
                            {item.cta}
                            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
                          </Link>
                        </div>
                      </article>
                    );
                  })}
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </div>
  );
}
