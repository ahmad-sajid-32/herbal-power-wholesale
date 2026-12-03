import Link from "next/link";
import { ArrowRight, KeyRound, MessageCircleQuestionMark, Users } from "lucide-react";
import home from "@/data/home.json";
import type { Faq } from "@/lib/catalog/types";
import Reveal from "@/components/Reveal";

const cardClass =
  "h-full rounded-3xl bg-surface p-6 shadow-xl ring-1 ring-border transition duration-300 hover:-translate-y-1 hover:shadow-2xl";

/**
 * The three action cards. On the home page they are pulled up with a negative
 * margin so they overlap the bottom edge of the TrustBar band (see app/page.tsx).
 */
export default function BottomCards({ faqs }: { faqs: Faq[] }) {
  return (
    <section className="grid gap-4 md:grid-cols-3 md:gap-5">
      <Reveal className="h-full">
        <article className={cardClass}>
          <div className="flex items-center gap-3">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-primary-soft">
              <KeyRound className="h-6 w-6 text-primary" aria-hidden="true" />
            </span>
            <h2 className="text-xl font-extrabold text-primary-dark">{home.portalCard.title}</h2>
          </div>
          <p className="mt-3 text-sm text-muted">{home.portalCard.body}</p>
          <Link
            href={home.portalCard.href}
            className="group mt-4 inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2 font-bold text-foreground transition duration-300 hover:bg-accent-soft hover:shadow-lg"
          >
            {home.portalCard.cta}
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
          </Link>
        </article>
      </Reveal>

      <Reveal delay={110} className="h-full">
        <article className={cardClass}>
          <div className="flex items-center gap-3">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-accent-soft">
              <MessageCircleQuestionMark className="h-6 w-6 text-accent-dark" aria-hidden="true" />
            </span>
            <h2 className="text-xl font-extrabold text-primary-dark">{home.faqCard.title}</h2>
          </div>
          <ul className="mt-3 space-y-2 text-sm">
            {faqs.slice(0, 3).map((f) => (
              <li key={f.question} className="flex items-start gap-2">
                <MessageCircleQuestionMark className="mt-0.5 h-4 w-4 shrink-0 text-accent-dark" aria-hidden="true" />
                {f.question}
              </li>
            ))}
          </ul>
          <Link
            href={home.faqCard.href}
            className="group mt-3 inline-flex items-center gap-1.5 font-semibold text-primary transition-colors duration-300 hover:text-primary-light"
          >
            {home.faqCard.cta}
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
          </Link>
        </article>
      </Reveal>

      <Reveal delay={220} className="h-full">
        <article className={cardClass}>
          <div className="flex items-center gap-3">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-primary-soft">
              <Users className="h-6 w-6 text-primary" aria-hidden="true" />
            </span>
            <h2 className="text-xl font-extrabold text-primary-dark">{home.joinCard.title}</h2>
          </div>
          <p className="mt-3 text-sm font-semibold text-accent-dark">{home.joinCard.body}</p>
          <Link
            href={home.joinCard.href}
            className="group mt-4 inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2 font-bold text-foreground transition duration-300 hover:bg-accent-soft hover:shadow-lg"
          >
            {home.joinCard.cta}
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
          </Link>
        </article>
      </Reveal>
    </section>
  );
}
