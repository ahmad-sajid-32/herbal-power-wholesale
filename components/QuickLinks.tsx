import Link from "next/link";
import { ArrowRight, CirclePlay, FileText, MapPin, type LucideIcon } from "lucide-react";
import home from "@/data/home.json";
import Reveal from "./Reveal";

function Card({
  title,
  urdu,
  cta,
  href,
  Icon,
}: {
  title: string;
  urdu: string;
  cta: string;
  href: string;
  Icon: LucideIcon;
}) {
  return (
    <article className="h-full rounded-2xl border border-border bg-surface p-5 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-primary hover:shadow-xl">
      <h3 className="flex items-center gap-2.5 text-lg font-bold text-primary">
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary-soft">
          <Icon className="h-5 w-5 text-primary" aria-hidden="true" />
        </span>
        {title}
      </h3>
      <p lang="ur" dir="rtl" className="mt-1.5 text-right font-urdu text-sm leading-[2] text-muted">
        {urdu}
      </p>
      <Link
        href={href}
        className="group mt-4 inline-flex items-center gap-1.5 rounded-full bg-primary px-4 py-2 text-sm font-semibold text-surface transition duration-300 hover:bg-primary-light hover:shadow-md"
      >
        {cta}
        <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
      </Link>
    </article>
  );
}

/**
 * Quick-link cards (Find a Store / Regulatory Documents / Video Library).
 * Formerly the products-section sidebar; now their own full-width section
 * directly below the products section, as a 3-column row (stacked on mobile).
 */
export default function QuickLinks() {
  const s = home.sidebar;
  const cards = [
    { ...s.store, Icon: MapPin },
    { ...s.documents, Icon: FileText },
    { ...s.videos, Icon: CirclePlay },
  ];
  return (
    <section aria-label="Quick links" className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
      {cards.map((c, idx) => (
        <Reveal key={c.title} delay={idx * 100} className={idx === 2 ? "sm:col-span-2 lg:col-span-1" : undefined}>
          <Card {...c} />
        </Reveal>
      ))}
    </section>
  );
}
