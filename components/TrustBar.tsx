import home from "@/data/home.json";
import { BadgeCheck, CreditCard, Headphones, ShieldCheck, Truck, type LucideIcon } from "lucide-react";
import Reveal from "@/components/Reveal";

const icons: Record<string, LucideIcon> = {
  shield: ShieldCheck,
  truck: Truck,
  headset: Headphones,
  card: CreditCard,
};

/**
 * Full-width deep-green trust band. Its extra bottom padding leaves an empty
 * area that the BottomCards row overlaps (see app/page.tsx), so the two read
 * as one layered section.
 */
export default function TrustBar() {
  return (
    <section aria-label="Why trust us" className="trust-bg w-full text-surface">
      <ul className="grid grid-cols-2 gap-x-4 gap-y-8 px-4 pb-32 pt-12 sm:px-6 md:pb-36 md:pt-14 lg:grid-cols-4 lg:px-10 2xl:px-16">
        {home.trustBar.map((t, idx) => {
          const Icon = icons[t.icon] ?? BadgeCheck;
          return (
            <li key={t.title}>
              <Reveal delay={idx * 90}>
                <div className="group flex flex-col items-center gap-3 text-center">
                  <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full border-2 border-accent bg-surface/5 transition-transform duration-300 group-hover:scale-110">
                    <Icon className="h-7 w-7 text-accent" aria-hidden="true" />
                  </span>
                  <span className="font-bold text-surface">{t.title}</span>
                </div>
              </Reveal>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
