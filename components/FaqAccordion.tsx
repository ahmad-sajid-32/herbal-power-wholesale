import { ChevronDown } from "lucide-react";
import type { Faq } from "@/lib/catalog/types";

/**
 * The site's single FAQ accordion (native details/summary with a rotating
 * chevron). Shared by the home FAQ section (first 6) and the /faqs page
 * (full list, searchable) so the pattern exists in exactly one place.
 */
export default function FaqAccordion({ faqs }: { faqs: Faq[] }) {
  return (
    <div className="space-y-3">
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
  );
}
