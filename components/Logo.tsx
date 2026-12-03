/* eslint-disable @next/next/no-img-element -- SVG logos: next/image does not optimise SVG, plain <img> is correct here. */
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
 * The one logo used by the desktop bar, the mobile bar and the mobile menu.
 * The "color" variant swaps desktop/mobile lockups via <picture>, matching
 * the CMS-configured logo files; "light" uses the cream recolour.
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
        <img src={lightSrc} alt={brandName} className={imgClassName} />
      ) : (
        <picture>
          <source media="(max-width: 639px)" srcSet={mobileSrc} />
          <img src={desktopSrc} alt={brandName} className={imgClassName} />
        </picture>
      )}
    </Link>
  );
}
