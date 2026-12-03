import Link from "next/link";
import { ArrowRight, Clock, MapPin, MessageCircle, Phone } from "lucide-react";
import { catalog } from "@/lib/catalog";
import copy from "@/data/contact.json";
import ContactForm from "@/components/ContactForm";
import Reveal from "@/components/Reveal";

export const metadata = { title: "Contact — Herbal Power Wholesale" };

const telHref = (phone: string) => `tel:${phone.replace(/\s+/g, "")}`;

/**
 * Contact page. Every channel shown comes from the site config (phone,
 * hours, WhatsApp social link) — no address is shown because the data
 * carries none. The form has no backend: ContactForm composes a WhatsApp
 * message and opens the business's wa.me link with it prefilled.
 * Copy: data/contact.json.
 */
export default async function ContactPage() {
  const config = await catalog.getSiteConfig();
  const whatsapp = config.socials.find((s) => s.platform === "whatsapp");
  const cards = copy.cards;

  return (
    <div>
      {/* Banner */}
      <section className="page-hero relative overflow-hidden">
        {config.contactHeroImage && (
          <div aria-hidden="true" className="img-fade-left pointer-events-none absolute inset-y-0 right-0 hidden w-[46%] sm:block lg:w-[42%]">
            <img src={config.contactHeroImage} alt="" className="h-full w-full object-cover" />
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

      <section className="w-full px-4 py-8 sm:px-6 lg:px-10 lg:py-10 2xl:px-16">
        {/* Info cards — all values from the site config */}
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          <li>
            <Reveal className="h-full">
              <div className="flex h-full flex-col rounded-3xl border border-border bg-surface p-6 shadow-sm transition duration-300 hover:shadow-md">
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-accent-soft">
                  <Phone className="h-6 w-6 text-accent-dark" aria-hidden="true" />
                </span>
                <h2 className="mt-4 font-bold text-primary-dark">{cards.phone.title}</h2>
                <p className="mt-1.5 font-semibold text-foreground">{config.phone}</p>
                <a
                  href={telHref(config.phone)}
                  className="group mt-3 inline-flex items-center gap-1.5 text-sm font-bold text-accent-dark transition hover:text-primary"
                >
                  {cards.phone.action}
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
                </a>
              </div>
            </Reveal>
          </li>
          {whatsapp && (
            <li>
              <Reveal delay={90} className="h-full">
                <div className="flex h-full flex-col rounded-3xl border border-border bg-surface p-6 shadow-sm transition duration-300 hover:shadow-md">
                  <span className="flex h-12 w-12 items-center justify-center rounded-full bg-accent-soft">
                    <MessageCircle className="h-6 w-6 text-accent-dark" aria-hidden="true" />
                  </span>
                  <h2 className="mt-4 font-bold text-primary-dark">{cards.whatsapp.title}</h2>
                  <p className="mt-1.5 font-semibold text-foreground">{config.phone}</p>
                  <a
                    href={whatsapp.url}
                    target="_blank"
                    rel="noreferrer"
                    className="group mt-3 inline-flex items-center gap-1.5 text-sm font-bold text-accent-dark transition hover:text-primary"
                  >
                    {cards.whatsapp.action}
                    <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
                  </a>
                </div>
              </Reveal>
            </li>
          )}
          <li>
            <Reveal delay={180} className="h-full">
              <div className="flex h-full flex-col rounded-3xl border border-border bg-surface p-6 shadow-sm transition duration-300 hover:shadow-md">
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-accent-soft">
                  <Clock className="h-6 w-6 text-accent-dark" aria-hidden="true" />
                </span>
                <h2 className="mt-4 font-bold text-primary-dark">{cards.hours.title}</h2>
                <p className="mt-1.5 font-semibold text-foreground">{config.hours}</p>
                <p className="mt-3 text-sm text-muted">{cards.hours.text}</p>
              </div>
            </Reveal>
          </li>
          <li>
            <Reveal delay={270} className="h-full">
              <div className="flex h-full flex-col rounded-3xl border border-border bg-surface p-6 shadow-sm transition duration-300 hover:shadow-md">
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-accent-soft">
                  <MapPin className="h-6 w-6 text-accent-dark" aria-hidden="true" />
                </span>
                <h2 className="mt-4 font-bold text-primary-dark">{cards.store.title}</h2>
                <p className="mt-1.5 text-sm leading-relaxed text-muted">{cards.store.text}</p>
                <Link
                  href={cards.store.href}
                  className="group mt-3 inline-flex items-center gap-1.5 text-sm font-bold text-accent-dark transition hover:text-primary"
                >
                  {cards.store.action}
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
                </Link>
              </div>
            </Reveal>
          </li>
        </ul>

        {/* Form — composes a WhatsApp message, no backend */}
        <div className="mx-auto mt-10 max-w-3xl">
          <Reveal>
            {whatsapp && <ContactForm whatsappUrl={whatsapp.url} />}
          </Reveal>
        </div>
      </section>
    </div>
  );
}
