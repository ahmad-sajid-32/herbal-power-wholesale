import {
  Activity,
  Bone,
  Droplets,
  Dumbbell,
  HeartPulse,
  LayoutGrid,
  Leaf,
  Scale,
  ShieldPlus,
} from "lucide-react";

export interface CategoryNavItem {
  /** Selection key: "all" or the category slug. */
  key: string;
  label: string;
  /** Product count computed from the catalog data. */
  count: number;
}

/** Icon per category slug; anything unmapped falls back to a leaf. */
const CATEGORY_ICONS: Record<string, typeof Leaf> = {
  all: LayoutGrid,
  "muscles-wellness": Dumbbell,
  "herbal-oils": Droplets,
  "liver-care": HeartPulse,
  "sugar-care": Activity,
  immunity: ShieldPlus,
  "weight-care": Scale,
  "joint-care": Bone,
};

const iconFor = (key: string) => CATEGORY_ICONS[key] ?? Leaf;

/**
 * Single source for category selection UI, shared by the /products catalog:
 * the desktop "sidebar" card and the mobile horizontally scrollable "pills"
 * row are two renderings of the same items + selection handler — the
 * filtering logic lives only in CatalogBrowser.
 */
export default function CategoryNav({
  items,
  value,
  onChange,
  variant,
}: {
  items: CategoryNavItem[];
  value: string;
  onChange: (key: string) => void;
  variant: "sidebar" | "pills";
}) {
  if (variant === "pills") {
    return (
      <div className="mb-5 lg:hidden">
        <div
          role="group"
          aria-label="Product categories"
          className="flex gap-2 overflow-x-auto pb-1"
        >
          {items.map((item) => {
            const Icon = iconFor(item.key);
            const active = item.key === value;
            return (
              <button
                key={item.key}
                type="button"
                onClick={() => onChange(item.key)}
                aria-pressed={active}
                className={`inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border px-3.5 py-2 text-sm font-medium transition duration-300 ${
                  active
                    ? "border-primary bg-primary text-surface shadow-sm"
                    : "border-border bg-surface text-foreground/80 hover:border-primary hover:text-primary-dark"
                }`}
              >
                <Icon className="h-4 w-4" aria-hidden="true" />
                {item.label}
                <span className={active ? "text-xs text-surface/75" : "text-xs text-muted"}>
                  {item.count}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  return (
    <nav
      aria-label="Product categories"
      className="rounded-3xl border border-border bg-surface p-4 shadow-sm sm:p-5"
    >
      <h2 className="mb-3 px-1 text-lg font-bold text-primary-dark">Categories</h2>
      <ul className="space-y-1">
        {items.map((item) => {
          const Icon = iconFor(item.key);
          const active = item.key === value;
          return (
            <li key={item.key}>
              <button
                type="button"
                onClick={() => onChange(item.key)}
                aria-current={active ? "true" : undefined}
                className={`flex w-full items-center gap-3 rounded-2xl px-3 py-2.5 text-left text-sm transition duration-300 ${
                  active
                    ? "bg-primary-soft font-semibold text-primary-dark"
                    : "text-foreground/80 hover:bg-surface-muted hover:text-primary-dark"
                }`}
              >
                <span
                  className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full transition duration-300 ${
                    active ? "bg-primary text-surface" : "bg-primary-soft text-primary"
                  }`}
                >
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <span className="min-w-0 flex-1 truncate">{item.label}</span>
                <span
                  className={`shrink-0 rounded-full px-2 py-0.5 text-xs font-bold ${
                    active ? "bg-surface text-primary-dark" : "bg-surface-muted text-muted"
                  }`}
                >
                  {item.count}
                </span>
              </button>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
