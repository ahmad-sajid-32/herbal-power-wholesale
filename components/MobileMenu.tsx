"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronRight, Clock, Menu, Phone, ShoppingCart, X } from "lucide-react";
import { NAV_LINKS } from "@/lib/nav";
import Logo from "./Logo";
import HeaderActions from "./HeaderActions";

interface MobileMenuProps {
  brandName: string;
  desktopSrc: string;
  mobileSrc: string;
  lightSrc: string;
  phone: string;
  hours: string;
}

/**
 * Mobile header controls (cart icon with count badge + hamburger) and the
 * full-height deep-green menu panel. Links come from the shared NAV_LINKS
 * source and actions from HeaderActions — nothing is duplicated here.
 * The panel stays mounted so it can slide/fade; it is visibility-hidden
 * while closed.
 */
export default function MobileMenu({ brandName, desktopSrc, mobileSrc, lightSrc, phone, hours }: MobileMenuProps) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const close = useCallback(() => setOpen(false), []);

  // Close on route change (link clicks also call close directly).
  const [prevPathname, setPrevPathname] = useState(pathname);
  if (pathname !== prevPathname) {
    setPrevPathname(pathname);
    setOpen(false);
  }

  // Escape closes; body scroll is locked while the panel is open.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    document.addEventListener("keydown", onKey);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = previousOverflow;
    };
  }, [open, close]);

  return (
    <div className="lg:hidden">
      <div className="flex items-center gap-1.5">
        <Link
          href="/cart"
          aria-label="Cart, 0 items"
          className="relative flex h-10 w-10 items-center justify-center rounded-full text-primary transition-colors duration-300 hover:bg-primary-soft"
        >
          <ShoppingCart className="h-5 w-5" aria-hidden="true" />
          <span className="absolute -right-0.5 -top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-accent px-1 text-[10px] font-bold leading-none text-foreground">
            0
          </span>
        </Link>
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-expanded={open}
          aria-haspopup="dialog"
          aria-label="Open menu"
          className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary text-surface transition duration-300 hover:bg-primary-light"
        >
          <Menu className="h-5 w-5" aria-hidden="true" />
        </button>
      </div>

      <div
        role="dialog"
        aria-modal="true"
        aria-label="Menu"
        aria-hidden={!open}
        className={`fixed inset-0 z-50 flex flex-col bg-primary-dark transition-all duration-300 motion-reduce:transition-none ${
          open ? "visible translate-x-0 opacity-100" : "invisible translate-x-full opacity-0"
        }`}
      >
        <div className="flex items-center justify-between px-4 py-3 sm:px-6">
          <Logo
            brandName={brandName}
            desktopSrc={desktopSrc}
            mobileSrc={mobileSrc}
            lightSrc={lightSrc}
            variant="light"
            imgClassName="h-10 w-auto max-w-full"
            onClick={close}
          />
          <button
            type="button"
            onClick={close}
            aria-label="Close menu"
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-cream/60 text-cream transition duration-300 hover:bg-cream/10"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <nav aria-label="Mobile" className="flex-1 overflow-y-auto px-4 sm:px-6">
          <ul className="divide-y divide-cream/10 border-y border-cream/10">
            {NAV_LINKS.map((n) => {
              const active = pathname === n.href;
              return (
                <li key={n.href}>
                  <Link
                    href={n.href}
                    onClick={close}
                    aria-current={active ? "page" : undefined}
                    className={`flex items-center justify-between border-l-4 py-3.5 pl-3 pr-1 text-lg font-semibold transition-colors duration-300 ${
                      active ? "border-accent text-accent" : "border-transparent text-cream hover:text-accent"
                    }`}
                  >
                    {n.label}
                    <ChevronRight className="h-5 w-5 shrink-0 text-accent" aria-hidden="true" />
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="px-4 pb-6 pt-4 sm:px-6">
          <HeaderActions variant="stacked" />
          <p className="mt-4 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-cream/70">
            <span className="inline-flex items-center gap-1.5">
              <Clock className="h-3.5 w-3.5" aria-hidden="true" />
              {hours}
            </span>
            <span aria-hidden="true">·</span>
            <span className="inline-flex items-center gap-1.5">
              <Phone className="h-3.5 w-3.5" aria-hidden="true" />
              {phone}
            </span>
          </p>
        </div>
      </div>
    </div>
  );
}
