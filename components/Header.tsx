import Link from "next/link";
import { Search, ShoppingCart, UserRound } from "lucide-react";
import site from "@/data/site.json";
import { catalog } from "@/lib/catalog";

export default async function Header() {
  const siteConfig = await catalog.getSiteConfig();
  return (
    <header className="bg-surface">
      <div className="flex w-full flex-wrap items-center gap-3 px-4 py-3 sm:px-6 lg:px-10 2xl:px-16">
        <Link href="/" className="flex items-center" aria-label={`${siteConfig.brandName} home`}>
          <picture>
            <source media="(max-width: 639px)" srcSet={siteConfig.logoMobile} />
            <img src={siteConfig.logoDesktop} alt={siteConfig.brandName} className="h-12 w-auto max-w-full" />
          </picture>
        </Link>
        <form action="/products" role="search" className="order-3 flex w-full min-w-0 flex-1 max-sm:basis-full sm:order-none sm:w-auto">
          <label className="sr-only" htmlFor="global-search">
            Search products, cities or documents
          </label>
          <input
            id="global-search"
            name="q"
            placeholder={site.searchPlaceholder}
            className="w-full rounded-l-full border border-border bg-surface px-4 py-2 text-sm"
          />
          <button
            className="flex items-center justify-center rounded-r-full bg-primary px-4 text-surface transition-colors duration-300 hover:bg-primary-light"
            aria-label="Search"
          >
            <Search className="h-5 w-5" aria-hidden="true" />
          </button>
        </form>
        <div className="ml-auto flex items-center gap-2">
          <ul className="mr-1 hidden items-center gap-1 lg:flex" aria-label="Social links">
            {siteConfig.socials.map((s) => (
              <li key={s.platform}>
                <a
                  href={s.url}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={s.label}
                  className="rounded-full bg-primary-soft px-2.5 py-1 text-xs font-semibold text-primary transition duration-300 hover:bg-primary hover:text-surface"
                >
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
          <Link
            href="/portal"
            className="inline-flex items-center gap-1.5 rounded-full bg-primary px-4 py-2 text-sm font-semibold text-surface transition duration-300 hover:bg-primary-light hover:shadow-md"
          >
            <UserRound className="h-4 w-4" aria-hidden="true" />
            Practitioner Portal
          </Link>
          <Link
            href="/cart"
            className="inline-flex items-center gap-1.5 rounded-full bg-accent px-4 py-2 text-sm font-bold text-foreground transition duration-300 hover:bg-accent-soft hover:shadow-md"
            aria-label="Cart, 0 items"
          >
            <ShoppingCart className="h-4 w-4" aria-hidden="true" />
            Cart (0)
          </Link>
        </div>
      </div>
      <nav aria-label="Primary" className="bg-primary">
        <ul className="flex w-full flex-wrap gap-1 px-4 py-2 sm:px-6 lg:px-10 2xl:px-16">
          {site.nav.map((n, i) => (
            <li key={n.href}>
              <Link
                href={n.href}
                aria-current={i === 0 ? "page" : undefined}
                className={`nav-link block rounded-full px-3 py-1.5 text-sm font-semibold transition-colors duration-300 ${i === 0 ? "bg-accent text-foreground" : "text-surface hover:bg-primary-light"}`}
              >
                {n.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
