import Link from "next/link";
import {
  ArrowRight,
  Check,
  LayoutGrid,
  MessageCircle,
  ShoppingCart,
  Stethoscope,
  Store,
  type LucideIcon,
} from "lucide-react";
import { catalog } from "@/lib/catalog";
import copy from "@/data/portal.json";
import Reveal from "@/components/Reveal";

export const metadata = { title: "Practitioner Portal — Herbal Power Wholesale" };

const audienceIcons: Record<string, LucideIcon> = {
  stethoscope: Stethoscope,
  store: Store,
};
const actionIcons: Record<string, LucideIcon> = {
  grid: LayoutGrid,
  cart: ShoppingCart,
  chat: MessageCircle,
};

/**
 * Practitioner Portal page — deliberately honest: the portal is not open,
 * so this page says so (Opening Soon chip), shows what it will offer each
 * audience (benefits restated from the home page's portal card, the cart
 * page and the CTA banner — nothing new is promised), and routes visitors
 * to what works today: the catalog, the cart, and WhatsApp. There is NO
 * login or registration form. Copy: data/portal.json.
 */
export default async function PortalPage() {
  const config = await catalog.getSiteConfig();
  const whatsapp = config.socials.find((s) => s.platform === "whatsapp");

  return (
    <div>
      {/* Banner with Opening Soon chip */}
      <section className="page-hero relative overflow-hidden">
        {config.portalHeroImage && (
          <div aria-hidden="true" className="img-fade-left pointer-events-none absolute inset-y-0 right-0 hidden w-[46%] sm:block lg:w-[42%]">
            <img src={config.portalHeroImage} alt="" className="h-full w-full object-cover" />
            <div className="absolute inset-0 bg-primary/20" />
          </div>
        )}
        <div className="relative w-full px-4 py-10 sm:px-6 sm:py-12 lg:px-10 2xl:px-16">
          <Reveal>
            <span className="inline-flex items-center rounded-full bg-accent px-3.5 py-1.5 text-xs font-extrabold uppercase tracking-widest text-primary-dark">
              {copy.chip}
            </span>
            <h1 className="mt-4 font-serif text-4xl font-bold text-cream sm:text-5xl">{copy.title}</h1>
            <div aria-hidden="true" className="mt-4 h-[3px] w-44 rounded-full bg-accent" />
            <p className="mt-4 max-w-2xl font-medium text-cream/85">{copy.subtitle}</p>
          </Reveal>
        </div>
      </section>

      <section className="w-full px-4 py-8 sm:px-6 lg:px-10 lg:py-10 2xl:px-16">
        {/* Audience cards */}
        <ul className="grid gap-5 lg:grid-cols-2">
          {copy.audiences.map((a, idx) => {
            const Icon = audienceIcons[a.icon] ?? Stethoscope;
            return (
              <li key={a.title}>
                <Reveal delay={idx * 110} className="h-full">
                  <div className="h-full rounded-3xl border border-border bg-surface p-6 shadow-sm transition duration-300 hover:shadow-md sm:p-8">
                    <span className="flex h-12 w-12 items-center justify-center rounded-full bg-accent-soft">
                      <Icon className="h-6 w-6 text-accent-dark" aria-hidden="true" />
                    </span>
                    <h2 className="mt-4 text-xl font-extrabold text-primary-dark">{a.title}</h2>
                    <p className="mt-1.5 leading-relaxed text-muted">{a.text}</p>
                    <ul className="mt-5 space-y-3">
                      {a.benefits.map((b) => (
                        <li key={b} className="flex items-center gap-3 font-semibold text-primary-dark">
                          <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-accent">
                            <Check className="h-4 w-4 text-primary-dark" strokeWidth={3} aria-hidden="true" />
                          </span>
                          {b}
                        </li>
                      ))}
                    </ul>
                  </div>
                </Reveal>
              </li>
            );
          })}
        </ul>

        {/* What you can do today */}
        <Reveal delay={120}>
          <div className="trust-bg mt-8 rounded-3xl p-6 text-surface sm:p-8 lg:p-10">
            <h2 className="font-serif text-3xl font-bold text-cream">{copy.today.heading}</h2>
            <p className="mt-3 max-w-3xl font-medium leading-relaxed text-cream/85">{copy.today.note}</p>
            <ul className="mt-7 grid gap-5 md:grid-cols-3">
              {copy.today.actions.map((action) => {
                const Icon = actionIcons[action.icon] ?? LayoutGrid;
                const isWhatsApp = "external" in action && action.external === "whatsapp";
                const href = isWhatsApp ? whatsapp?.url : "href" in action ? action.href : undefined;
                if (!href) return null;
                const buttonClass = isWhatsApp
                  ? "bg-accent text-primary-dark hover:bg-accent-dark"
                  : "bg-primary text-surface hover:bg-primary-light";
                const inner = (
                  <>
                    <span className="flex h-11 w-11 items-center justify-center rounded-full bg-accent-soft">
                      <Icon className="h-5 w-5 text-accent-dark" aria-hidden="true" />
                    </span>
                    <h3 className="mt-3.5 font-bold text-primary-dark">{action.title}</h3>
                    <p className="mt-1.5 flex-1 text-sm leading-relaxed text-muted">{action.text}</p>
                    <span
                      className={`group mt-4 inline-flex items-center gap-2 self-start rounded-full px-5 py-2 text-sm font-bold transition ${buttonClass}`}
                    >
                      {action.ctaLabel}
                      <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
                    </span>
                  </>
                );
                return (
                  <li key={action.title} className="flex">
                    {isWhatsApp ? (
                      <a
                        href={href}
                        target="_blank"
                        rel="noreferrer"
                        className="group flex w-full flex-col rounded-3xl bg-surface p-5 shadow-md transition duration-300 hover:shadow-xl"
                      >
                        {inner}
                      </a>
                    ) : (
                      <Link
                        href={href}
                        className="group flex w-full flex-col rounded-3xl bg-surface p-5 shadow-md transition duration-300 hover:shadow-xl"
                      >
                        {inner}
                      </Link>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
