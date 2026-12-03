import site from "@/data/site.json";
import { catalog } from "@/lib/catalog";

export default async function Footer() {
  const siteConfig = await catalog.getSiteConfig();
  return (
    <footer className="mt-10 bg-primary-dark text-surface">
      <div className="flex w-full flex-wrap items-center justify-between gap-3 px-4 py-5 sm:px-6 lg:px-10 2xl:px-16">
        <p className="font-bold">
          {siteConfig.brandName} – <span className="text-accent">{site.footerTagline}</span>
        </p>
        <ul className="flex flex-wrap gap-3">
          {siteConfig.socials.map((s) => (
            <li key={s.platform}>
              <a
                href={s.url}
                target="_blank"
                rel="noreferrer"
                aria-label={s.label}
                className="rounded-full bg-primary px-3 py-1 text-sm transition duration-300 hover:bg-accent hover:text-foreground"
              >
                {s.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}
