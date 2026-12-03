import { BadgeCheck, Headphones, ShieldCheck, Tag, type LucideIcon } from "lucide-react";
import { catalog } from "@/lib/catalog";
import copy from "@/data/about.json";
import CtaBanner from "@/components/CtaBanner";
import Reveal from "@/components/Reveal";

export const metadata = { title: "About Us — Herbal Power Wholesale" };

const icons: Record<string, LucideIcon> = {
  shield: ShieldCheck,
  "badge-check": BadgeCheck,
  tag: Tag,
  headset: Headphones,
};

/**
 * About page, built only from what the site already states elsewhere: who
 * the business serves (store locator / CTA copy), the trust themes carried
 * across the site, and the ordering flow described on the cart page and in
 * the FAQs. No history, people or numbers are invented. Copy: data/about.json.
 * The closing banner reuses the home page's CtaBanner (its partner-facing
 * copy fits this page unchanged; the photo comes from hero slide 1).
 */
export default async function AboutPage() {
  const [slides, config] = await Promise.all([catalog.getHeroSlides(), catalog.getSiteConfig()]);
  return (
    <div>
      {/* Banner */}
      <section className="page-hero relative overflow-hidden">
        {config.aboutHeroImage && (
          <div aria-hidden="true" className="img-fade-left pointer-events-none absolute inset-y-0 right-0 hidden w-[46%] sm:block lg:w-[42%]">
            <img src={config.aboutHeroImage} alt="" className="h-full w-full object-cover" />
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

      {/* Intro */}
      <section className="w-full px-4 py-10 sm:px-6 lg:px-10 lg:py-12 2xl:px-16">
        <div className="max-w-3xl">
          <Reveal>
            <h2 className="text-2xl font-extrabold text-primary-dark sm:text-3xl">{copy.intro.heading}</h2>
            <div aria-hidden="true" className="mt-3 h-1 w-14 rounded-full bg-accent" />
            {copy.intro.paragraphs.map((p) => (
              <p key={p.slice(0, 24)} className="mt-4 leading-relaxed text-muted">
                {p}
              </p>
            ))}
          </Reveal>
        </div>
      </section>

      {/* Values — the site's trust themes as cards */}
      <section className="w-full px-4 pb-10 sm:px-6 lg:px-10 lg:pb-12 2xl:px-16">
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {copy.values.map((v, idx) => {
            const Icon = icons[v.icon] ?? ShieldCheck;
            return (
              <li key={v.title}>
                <Reveal delay={idx * 90} className="h-full">
                  <div className="flex h-full flex-col rounded-3xl border border-border bg-surface p-6 shadow-sm transition duration-300 hover:shadow-md">
                    <span className="flex h-12 w-12 items-center justify-center rounded-full bg-accent-soft">
                      <Icon className="h-6 w-6 text-accent-dark" aria-hidden="true" />
                    </span>
                    <h3 className="mt-4 font-bold text-primary-dark">{v.title}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-muted">{v.text}</p>
                  </div>
                </Reveal>
              </li>
            );
          })}
        </ul>
      </section>

      {/* How ordering works */}
      <section className="w-full px-4 pb-12 sm:px-6 lg:px-10 lg:pb-14 2xl:px-16">
        <Reveal>
          <h2 className="text-2xl font-extrabold text-primary-dark sm:text-3xl">{copy.steps.heading}</h2>
          <div aria-hidden="true" className="mt-3 h-1 w-14 rounded-full bg-accent" />
        </Reveal>
        <ol className="mt-7 grid gap-5 md:grid-cols-3">
          {copy.steps.items.map((s, idx) => (
            <li key={s.title}>
              <Reveal delay={idx * 110} className="h-full">
                <div className="h-full rounded-3xl border border-border bg-surface p-6 shadow-sm transition duration-300 hover:shadow-md">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-primary font-serif text-lg font-bold text-cream">
                    {idx + 1}
                  </span>
                  <h3 className="mt-4 font-bold text-primary-dark">{s.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted">{s.text}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </section>

      {/* Closing CTA — shared with the home page */}
      {slides[0] && <CtaBanner slide={slides[0]} />}
    </div>
  );
}
