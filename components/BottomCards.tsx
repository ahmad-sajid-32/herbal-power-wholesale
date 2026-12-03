import Link from "next/link";
import { ArrowRight, KeyRound, Users } from "lucide-react";
import home from "@/data/home.json";
import Reveal from "@/components/Reveal";

const cardClass =
  "flex h-full flex-col rounded-3xl bg-surface p-6 shadow-xl ring-1 ring-border transition duration-300 hover:-translate-y-1 hover:shadow-2xl sm:p-8";

const ctaClass =
  "group inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2 font-bold text-foreground transition duration-300 hover:bg-accent-soft hover:shadow-lg";

/**
 * The two action cards. On the home page they are pulled up with a negative
 * margin so they overlap the bottom edge of the TrustBar band (see app/page.tsx).
 * Both cards stretch to equal height and pin their CTA to the bottom (mt-auto)
 * so the buttons share one baseline. FAQs live in their own section
 * (components/HomeFaqSection.tsx).
 */
export default function BottomCards() {
  return (
    <section className="grid items-stretch gap-4 md:grid-cols-2 md:gap-5">
      <Reveal className="h-full">
        <article className={cardClass}>
          <div className="flex items-center gap-3">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-primary-soft">
              <KeyRound className="h-6 w-6 text-primary" aria-hidden="true" />
            </span>
            <h2 className="text-xl font-extrabold text-primary-dark">{home.portalCard.title}</h2>
          </div>
          <p className="mt-3 text-sm text-muted">{home.portalCard.body}</p>
          <div className="mt-auto pt-5">
            <Link href={home.portalCard.href} className={ctaClass}>
              {home.portalCard.cta}
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
            </Link>
          </div>
        </article>
      </Reveal>

      <Reveal delay={110} className="h-full">
        <article className={cardClass}>
          <div className="flex items-center gap-3">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-primary-soft">
              <Users className="h-6 w-6 text-primary" aria-hidden="true" />
            </span>
            <h2 className="text-xl font-extrabold text-primary-dark">{home.joinCard.title}</h2>
          </div>
          <p className="mt-3 text-sm font-semibold text-accent-dark">{home.joinCard.body}</p>
          <div className="mt-auto pt-5">
            <Link href={home.joinCard.href} className={ctaClass}>
              {home.joinCard.cta}
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
            </Link>
          </div>
        </article>
      </Reveal>
    </section>
  );
}
