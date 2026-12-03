import { Clock, Phone } from "lucide-react";
import { catalog } from "@/lib/catalog";
import Logo from "./Logo";
import NavLinks from "./NavLinks";
import HeaderActions from "./HeaderActions";
import MobileMenu from "./MobileMenu";

/**
 * Header (Direction C2): a slim deep-green utility strip over a single
 * white navbar row — logo left, centred page links, Portal/Cart right.
 * No search bar and no social links here (socials live in the footer;
 * /products keeps its own working search). All pieces are shared
 * components fed by the single NAV_LINKS source and the site config.
 */
export default async function Header() {
  const siteConfig = await catalog.getSiteConfig();
  const logoProps = {
    brandName: siteConfig.brandName,
    desktopSrc: siteConfig.logoDesktop,
    mobileSrc: siteConfig.logoMobile,
    lightSrc: siteConfig.logoLight,
  };

  return (
    <header>
      {/* Utility strip — kept deliberately slim (h-9) */}
      <div className="bg-primary-dark text-cream">
        <div className="flex h-9 w-full items-center justify-between gap-4 px-4 text-xs sm:px-6 lg:px-10 2xl:px-16">
          <p className="hidden font-medium text-cream/80 min-[480px]:block">{siteConfig.stripTagline}</p>
          <div className="ml-auto flex items-center gap-4 sm:gap-5">
            <a
              href={`tel:${siteConfig.phone.replace(/[^+\d]/g, "")}`}
              className="inline-flex items-center gap-1.5 font-semibold transition-colors duration-300 hover:text-accent"
            >
              <Phone className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
              {siteConfig.phone}
            </a>
            <span className="inline-flex items-center gap-1.5 text-cream/85">
              <Clock className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
              {siteConfig.hours}
            </span>
          </div>
        </div>
      </div>

      {/* Navbar row */}
      <div className="border-b border-border bg-surface">
        <div className="flex w-full items-center justify-between gap-3 px-4 py-2.5 sm:px-6 lg:px-10 2xl:px-16">
          <Logo {...logoProps} imgClassName="h-11 w-auto max-w-full sm:h-12" />
          <NavLinks />
          <div className="hidden lg:block">
            <HeaderActions />
          </div>
          <MobileMenu {...logoProps} phone={siteConfig.phone} hours={siteConfig.hours} />
        </div>
      </div>
    </header>
  );
}
