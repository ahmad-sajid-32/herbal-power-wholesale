import home from "@/data/home.json";
import { BadgeCheck, CreditCard, Headphones, ShieldCheck, Truck, type LucideIcon } from "lucide-react";

const icons: Record<string, LucideIcon> = {
  shield: ShieldCheck,
  truck: Truck,
  headset: Headphones,
  card: CreditCard,
};

export default function TrustBar() {
  return (
    <section aria-label="Why trust us" className="rounded-2xl border border-border bg-surface shadow-sm">
      <ul className="grid gap-3 p-4 sm:grid-cols-2 lg:grid-cols-4">
        {home.trustBar.map((t) => {
          const Icon = icons[t.icon] ?? BadgeCheck;
          return (
            <li key={t.title} className="group flex items-center gap-3 font-semibold text-primary-dark">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-primary-soft transition-transform duration-300 group-hover:scale-110">
                <Icon className="h-[22px] w-[22px] text-primary" aria-hidden="true" />
              </span>
              {t.title}
            </li>
          );
        })}
      </ul>
    </section>
  );
}
