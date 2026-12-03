"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { NAV_LINKS } from "@/lib/nav";

/**
 * Desktop centre nav. Active page (from usePathname) keeps the gold
 * underline via .nav-link-active; every link gets the animated gold
 * underline on hover/focus from .nav-link in globals.css.
 */
export default function NavLinks() {
  const pathname = usePathname();

  return (
    <nav aria-label="Primary" className="hidden lg:block">
      <ul className="flex items-center gap-0.5 xl:gap-1.5">
        {NAV_LINKS.map((n) => {
          const active = pathname === n.href;
          return (
            <li key={n.href}>
              <Link
                href={n.href}
                aria-current={active ? "page" : undefined}
                className={`nav-link block whitespace-nowrap px-3 py-2 text-sm font-semibold transition-colors duration-300 ${
                  active ? "nav-link-active text-primary" : "text-primary-dark hover:text-primary"
                }`}
              >
                {n.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
