import Link from "next/link";
import { ArrowRight, ChevronDown, MessageCircleQuestionMark } from "lucide-react";
import home from "@/data/home.json";
import type { Faq } from "@/lib/catalog/types";
import Reveal from "@/components/Reveal";

/**
 * FAQ accordion section for the home page (moved out of the old BottomCards
 * FAQ card). The home page passes only the first 6 FAQs; the full list lives
 * on /faqs, linked by the "View All FAQs" button below the accordion. Uses
 * the same details/summary accordion pattern as app/faqs/page.tsx — that
 * page stays untouched.
 */
export default function HomeFaqSection({ faqs }: { faqs: Faq[] }) {
  if (faqs.length === 0) return null;
  return (
    <section aria-labelledby="home-faq-heading" className="w-full px-4 pb-14 sm:px-6 lg:px-10 lg:pb-16 2xl:px-16">
      <div className="mx-auto max-w-4xl">
        <Reveal>
          <h2 id="home-faq-heading" className="flex items-center gap-3 text-xl font-extrabold text-primary sm:text-2xl">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-accent-soft">
              <MessageCircleQuestionMark className="h-5 w-5 text-accent-dark" aria-hidden="true" />
            </span>
            {home.faqCard.title}
          </h2>
          <div aria-hidden="true" className="mt-3 h-1 w-14 rounded-full bg-accent" />
          <p className="mt-3 text-muted">{home.faqSection.sub}</p>
        </Reveal>

        <Reveal delay={110}>
          <div className="mt-6 space-y-3">
            {faqs.map((f) => (
              <details
                key={f.question}
                className="faq group rounded-xl border border-border bg-surface p-4 transition duration-300 hover:border-primary hover:shadow-md"
              >
                <summary className="flex cursor-pointer items-center justify-between gap-3 font-semibold text-primary-dark">
                  {f.question}
                  <ChevronDown
                    className="h-5 w-5 shrink-0 text-primary transition-transform duration-300 group-open:rotate-180"
                    aria-hidden="true"
                  />
                </summary>
                <p className="mt-2 text-muted">{f.answer}</p>
              </details>
            ))}
          </div>
        </Reveal>

        <Reveal delay={150}>
          <div className="mt-7 flex flex-col items-center justify-center gap-4 sm:flex-row sm:gap-6">
            <Link
              href="/faqs"
              className="group inline-flex items-center gap-2 rounded-full bg-primary px-6 py-2.5 font-bold text-surface shadow-md transition duration-300 hover:bg-primary-light hover:shadow-xl"
            >
              View All FAQs
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
            </Link>
            <p className="text-center text-muted">
              {home.faqSection.contactPrompt}{" "}
              <Link
                href={home.faqSection.contactHref}
                className="group inline-flex items-center gap-1.5 font-semibold text-primary transition-colors duration-300 hover:text-primary-light"
              >
                {home.faqSection.contactCta}
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
              </Link>
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
