import site from "@/data/site.json";

export interface NavLinkItem {
  label: string;
  href: string;
}

/**
 * Single source of truth for the primary navigation.
 * Consumed by the desktop NavLinks and the MobileMenu so the
 * link list is never duplicated between the two.
 */
export const NAV_LINKS: NavLinkItem[] = site.nav as NavLinkItem[];
