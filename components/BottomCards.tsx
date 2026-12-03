import Link from "next/link"; import home from "@/data/home.json"; import type {Faq} from "@/lib/catalog/types";
export default function BottomCards({faqs}:{faqs:Faq[]}){
 return <section className="grid gap-4 md:grid-cols-3">
  <article className="rounded-xl bg-primary p-5 text-surface"><h2 className="text-xl font-extrabold">{home.portalCard.title}</h2><p className="mt-2 text-sm">{home.portalCard.body}</p><Link href={home.portalCard.href} className="mt-4 inline-block rounded-full bg-accent px-5 py-2 font-bold text-foreground">{home.portalCard.cta} →</Link></article>
  <article className="rounded-xl border border-border bg-accent-soft p-5"><h2 className="text-xl font-extrabold text-primary-dark">{home.faqCard.title}</h2><ul className="mt-2 space-y-1 text-sm">{faqs.slice(0,3).map(f=><li key={f.question}>? {f.question}</li>)}</ul><Link href={home.faqCard.href} className="mt-3 inline-block font-semibold text-primary underline">{home.faqCard.cta} →</Link></article>
  <article className="rounded-xl bg-primary-dark p-5 text-surface"><h2 className="text-xl font-extrabold">{home.joinCard.title}</h2><p className="mt-2 text-sm text-accent">{home.joinCard.body}</p><Link href={home.joinCard.href} className="mt-4 inline-block rounded-full bg-accent px-5 py-2 font-bold text-foreground">{home.joinCard.cta} →</Link></article>
 </section>;
}
