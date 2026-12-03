import { ChevronDown } from "lucide-react";
import { catalog } from "@/lib/catalog";
import Reveal from "@/components/Reveal";

export const metadata = { title: "FAQs — Herbal Power Wholesale" };

export default async function FaqsPage() {
  const faqs = await catalog.getFaqs();
  return (
    <div className="w-full px-4 py-8 sm:px-6 lg:px-10 2xl:px-16">
      <Reveal>
        <h1 className="text-3xl font-extrabold text-primary-dark">Frequently Asked Questions</h1>
        <div aria-hidden="true" className="mt-3 h-1 w-14 rounded-full bg-accent" />
      </Reveal>
      <div className="mt-6 max-w-4xl space-y-3">
        {faqs.map((f) => (
          <details
            key={f.question}
            className="faq group rounded-xl border border-border bg-surface p-4 transition duration-300 hover:border-primary hover:shadow-md"
          >
            <summary className="flex cursor-pointer items-center justify-between gap-3 font-bold text-primary">
              {f.question}
              <ChevronDown
                className="h-5 w-5 shrink-0 transition-transform duration-300 group-open:rotate-180"
                aria-hidden="true"
              />
            </summary>
            <p className="mt-2 text-muted">{f.answer}</p>
          </details>
        ))}
      </div>
    </div>
  );
}
