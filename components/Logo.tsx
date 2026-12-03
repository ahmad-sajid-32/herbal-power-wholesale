/* eslint-disable @next/next/no-img-element -- Art-directed <picture> lockups from CMS paths; explicit width/height below prevents layout shift. */
import Link from "next/link";

interface LogoProps {
  brandName: string;
  desktopSrc: string;
  mobileSrc: string;
  lightSrc: string;
  /** "color" = standard lockup on light surfaces; "light" = cream lockup on deep-green surfaces. */
  variant?: "color" | "light";
  imgClassName?: string;
  onClick?: () => void;
}

/**
 * The one logo used by the desktop bar, the mobile bar, the mobile menu and
 * the footer. Generated PNGs (transparent): "color" renders the full lockup
 * (1000×333) on sm+ screens and the dedicated mobile emblem (512×542,
 * brand.logoMobile) at 40px tall below that; "light" uses the cream/gold
 * lockup (1000×333) for deep-green surfaces.
 */
export default function Logo({
  brandName,
  desktopSrc,
  mobileSrc,
  lightSrc,
  variant = "color",
  imgClassName = "h-12 w-auto max-w-full",
  onClick,
}: LogoProps) {
  return (
    <Link href="/" onClick={onClick} className="flex shrink-0 items-center" aria-label={`${brandName} home`}>
      {variant === "light" ? (
        <img src={lightSrc} alt={brandName} width={1000} height={333} className={imgClassName} />
      ) : (
        <>
          {/* Mobile: emblem-only lockup (logo-icon.png), sized to read clearly in the compact bar */}
          <img src={mobileSrc} alt={brandName} width={512} height={542} className="h-10 w-auto max-w-full sm:hidden" />
          {/* sm and up: full colour lockup */}
          <img src={desktopSrc} alt={brandName} width={1000} height={333} className={`hidden sm:block ${imgClassName}`} />
        </>
      )}
    </Link>
  );
}
