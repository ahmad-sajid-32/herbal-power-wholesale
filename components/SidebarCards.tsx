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
    <article className="h-full rounded-2xl border border-border bg-surface p-4 shadow-sm transition duration-300 hover:border-primary hover:shadow-md">
      <h3 className="flex items-center gap-2.5 font-bold text-primary">
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary-soft">
          <Icon className="h-5 w-5 text-primary" aria-hidden="true" />
        </span>
        {title}
      </h3>
      <p lang="ur" dir="rtl" className="mt-1 text-right font-urdu text-sm leading-[2] text-muted">
        {urdu}
      </p>
      <Link
        href={href}
        className="group mt-3 inline-flex items-center gap-1.5 rounded-full bg-primary px-4 py-1.5 text-sm font-semibold text-surface transition duration-300 hover:bg-primary-light hover:shadow-md"
      >
        {cta}
        <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
      </Link>
    </article>
  );
}

export default function SidebarCards() {
  const s = home.sidebar;
  return (
    <aside className="grid content-start gap-4" aria-label="Quick links">
      <Reveal>
        <Card {...s.store} Icon={MapPin} />
      </Reveal>
      <Reveal delay={100}>
        <Card {...s.documents} Icon={FileText} />
      </Reveal>
      <Reveal delay={200}>
        <Card {...s.videos} Icon={CirclePlay} />
      </Reveal>
    </aside>
  );
}
