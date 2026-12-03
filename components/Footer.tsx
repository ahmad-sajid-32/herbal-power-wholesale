import Link from "next/link";
import type { SVGProps } from "react";
import { catalog } from "@/lib/catalog";
import { NAV_LINKS } from "@/lib/nav";
import site from "@/data/site.json";
import Logo from "@/components/Logo";

/**
 * Footer (Prototype B): everything centred on a deep-green band — large cream
 * logo, letterspaced tagline, the shared NAV_LINKS row separated by gold
 * dots, gold-ringed social circles, an Urdu line, then a thin divider and a
 * three-part bottom row (copyright · city · hours). Links and contact facts
 * come from the same single sources as the header (lib/nav.ts, site config).
 *
 * Social glyphs are inline SVGs: the installed lucide-react ships no brand
 * icons at all. Facebook/YouTube/LinkedIn use the classic lucide stroke
 * paths; WhatsApp (never in lucide) uses its filled brand path.
 */
type IconProps = SVGProps<SVGSVGElement>;

const strokeProps = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": true,
} as const;

const FacebookIcon = (props: IconProps) => (
  <svg {...strokeProps} {...props}>
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
  </svg>
);

const YoutubeIcon = (props: IconProps) => (
  <svg {...strokeProps} {...props}>
    <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17" />
    <path d="m10 15 5-3-5-3z" />
  </svg>
);

const LinkedinIcon = (props: IconProps) => (
  <svg {...strokeProps} {...props}>
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect width="4" height="12" x="2" y="9" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

const WhatsappIcon = (props: IconProps) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z" />
  </svg>
);

const socialIcons: Record<string, (props: IconProps) => React.ReactNode> = {
  facebook: FacebookIcon,
  youtube: YoutubeIcon,
  whatsapp: WhatsappIcon,
  linkedin: LinkedinIcon,
};

/** Cached so the prerenderer accepts the current-time read (Next 16 cache components). */
async function currentYear() {
  "use cache";
  return new Date().getFullYear();
}

export default async function Footer() {
  const siteConfig = await catalog.getSiteConfig();
  const year = await currentYear();
  return (
    <footer className="bg-primary-dark text-cream">
      <div className="flex w-full flex-col items-center px-4 pb-8 pt-12 text-center sm:px-6 lg:px-10 lg:pt-14 2xl:px-16">
        <Logo
          brandName={siteConfig.brandName}
          desktopSrc={siteConfig.logoDesktop}
          mobileSrc={siteConfig.logoMobile}
          lightSrc={siteConfig.logoLight}
          variant="light"
          imgClassName="h-20 w-auto max-w-full sm:h-24"
        />
        <p className="mt-4 text-xs font-bold uppercase tracking-[0.3em] text-cream/80">{siteConfig.tagline}</p>

        <nav aria-label="Footer" className="mt-8">
          <ul className="flex flex-wrap items-center justify-center gap-x-3 gap-y-2">
            {NAV_LINKS.map((link, idx) => (
              <li key={link.href} className="flex items-center gap-3">
                {idx > 0 && (
                  <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-accent" />
                )}
                <Link
                  href={link.href}
                  className="font-semibold text-cream transition-colors duration-300 hover:text-accent"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <ul className="mt-7 flex flex-wrap justify-center gap-3" aria-label="Social media">
          {siteConfig.socials.map((s) => {
            const Icon = socialIcons[s.platform] ?? FacebookIcon;
            return (
              <li key={s.platform}>
                <a
                  href={s.url}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={s.label}
                  className="flex h-11 w-11 items-center justify-center rounded-full text-cream ring-1 ring-accent/70 transition duration-300 hover:bg-accent hover:text-primary-dark"
                >
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </a>
              </li>
            );
          })}
        </ul>

        <p dir="rtl" lang="ur" className="mt-7 font-urdu text-lg font-bold leading-[2] text-cream/90">
          {site.urduTagline}
        </p>

        <div aria-hidden="true" className="mt-8 w-full border-t border-cream/10" />

        <div className="mt-6 flex w-full flex-col items-center gap-2 text-sm text-cream/70 sm:flex-row sm:justify-between sm:gap-4">
          <p>
            © {year} {siteConfig.brandName}
          </p>
          <p>Lahore, Pakistan</p>
          <p>{siteConfig.hours}</p>
        </div>
      </div>
    </footer>
  );
}
