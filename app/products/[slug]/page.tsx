import type { ReactNode } from "react";
import { notFound } from "next/navigation";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  BadgeCheck,
  ChevronDown,
  ChevronRight,
} from "lucide-react";
import { catalog } from "@/lib/catalog";
import ProductCard from "@/components/ProductCard";
import ProductActions from "@/components/ProductActions";
import ProductVisual from "@/components/ProductVisual";

export async function generateStaticParams() {
  return (await catalog.getProducts()).map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = await catalog.getProductBySlug(slug);
  return { title: p ? `${p.name} — Herbal Power Wholesale` : "Product not found" };
}

/** Accordion row in the same details/summary pattern as the FAQ accordions. */
function DetailAccordion({
  title,
  defaultOpen = false,
  children,
}: {
  title: string;
  defaultOpen?: boolean;
  children: ReactNode;
}) {
  return (
    <details
      open={defaultOpen}
      className="faq group rounded-xl border border-border bg-surface p-4 transition duration-300 hover:border-primary hover:shadow-md"
    >
      <summary className="flex cursor-pointer items-center justify-between gap-3 font-semibold text-primary-dark">
        {title}
        <ChevronDown
          className="h-5 w-5 shrink-0 text-primary transition-transform duration-300 group-open:rotate-180"
          aria-hidden="true"
        />
      </summary>
      <div className="mt-3">{children}</div>
    </details>
  );
}

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = await catalog.getProductBySlug(slug);
  if (!p) notFound();

  // Facts grid carries only facts the catalog actually holds for this product.
  const facts: { label: string; value: string }[] = [
    { label: "Size", value: p.size },
    { label: "Category", value: p.category },
    ...(p.drapRegNo ? [{ label: "DRAP No.", value: p.drapRegNo }] : []),
  ];

  // Related: same category first, then the rest of the catalog, max 3.
  const others = (await catalog.getProducts()).filter((x) => x.slug !== p.slug);
  const related = [
    ...others.filter((x) => x.category === p.category),
    ...others.filter((x) => x.category !== p.category),
  ].slice(0, 3);

  return (
    <div className="w-full px-4 py-8 sm:px-6 lg:px-10 lg:py-12 2xl:px-16">
      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb">
        <ol className="flex flex-wrap items-center gap-1.5 text-sm text-muted">
          <li>
            <Link href="/" className="font-medium transition-colors duration-300 hover:text-primary">
              Home
            </Link>
          </li>
          <li aria-hidden="true">
            <ChevronRight className="h-4 w-4" />
          </li>
          <li>
            <Link href="/products" className="font-medium transition-colors duration-300 hover:text-primary">
              Products
            </Link>
          </li>
          <li aria-hidden="true">
            <ChevronRight className="h-4 w-4" />
          </li>
          <li aria-current="page" className="font-semibold text-primary-dark">
            {p.name}
          </li>
        </ol>
      </nav>

      <div className="mt-6 grid gap-10 lg:grid-cols-2 lg:gap-12">
        {/* Gallery panel — one image per product in the catalog (no thumbnail strip) */}
        <div className="self-start lg:sticky lg:top-6">
          <div className="relative overflow-hidden rounded-3xl border border-border bg-surface shadow-sm">
            {p.image ? (
              // eslint-disable-next-line @next/next/no-img-element -- catalog images are CMS-managed paths served from /public
              <img src={p.image} alt={p.name} className="aspect-square w-full object-cover" />
            ) : (
              <ProductVisual name={p.name} large />
            )}
            {p.drapRegNo && (
              <span className="absolute right-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-surface/90 px-3 py-1.5 text-xs font-bold text-primary-dark shadow-md backdrop-blur">
                <BadgeCheck className="h-4 w-4 text-primary" aria-hidden="true" />
                DRAP Registered
              </span>
            )}
          </div>
        </div>

        {/* Buy panel */}
        <div>
          <span className="inline-flex rounded-full bg-primary-soft px-3 py-1 text-xs font-bold uppercase tracking-wide text-primary">
            {p.category}
          </span>
          <h1 className="mt-3 font-serif text-4xl font-bold leading-tight text-primary-dark sm:text-5xl">
            {p.name}
          </h1>
          {p.urduName && (
            <p lang="ur" className="mt-2 font-urdu text-2xl leading-[1.9] text-accent-dark">
              {p.urduName}
            </p>
          )}
          <p className="mt-4 leading-relaxed text-muted">{p.description}</p>

          <p className="mt-6 flex flex-wrap items-baseline gap-x-2.5">
            <span className="text-4xl font-extrabold text-primary-dark">Rs. {p.price}</span>
            <span className="text-muted">/ {p.unit} · Wholesale Price</span>
          </p>

          <dl
            className={`mt-6 grid gap-3 ${facts.length === 3 ? "sm:grid-cols-3" : "sm:grid-cols-2"}`}
          >
            {facts.map((f) => (
              <div key={f.label} className="rounded-2xl border border-border bg-surface p-4">
                <dt className="text-xs font-semibold uppercase tracking-wide text-muted">{f.label}</dt>
                <dd className="mt-1 font-bold text-primary-dark">{f.value}</dd>
              </div>
            ))}
          </dl>

          <ProductActions productName={p.name} />

          {/* Accordions — only sections whose data exists for this product */}
          <div className="mt-8 space-y-3">
            {p.ingredients && (
              <DetailAccordion title="Ingredients" defaultOpen>
                <p className="text-muted">{p.ingredients}</p>
              </DetailAccordion>
            )}
            {p.usage && (
              <DetailAccordion title="How to Use">
                <p className="text-muted">{p.usage}</p>
              </DetailAccordion>
            )}
            <DetailAccordion title="Compliance & DRAP">
              {p.drapRegNo && (
                <p className="text-muted">
                  <span className="font-semibold text-primary-dark">DRAP Reg. No.:</span> {p.drapRegNo}
                </p>
              )}
              <p className="mt-1 text-muted">
                Copies of the regulatory documents behind our product range are published in our
                documents library.
              </p>
              <Link
                href="/documents"
                className="group mt-2 inline-flex items-center gap-1.5 font-semibold text-primary transition-colors duration-300 hover:text-primary-light"
              >
                View Regulatory Documents
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Link>
            </DetailAccordion>
          </div>
        </div>
      </div>

      {/* Related products */}
      {related.length > 0 && (
        <section aria-labelledby="related-heading" className="mt-16">
          <h2 id="related-heading" className="font-serif text-2xl font-bold text-primary-dark sm:text-3xl">
            Related Products
          </h2>
          <div aria-hidden="true" className="mt-3 h-1 w-14 rounded-full bg-accent" />
          <div className="mt-7 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((r, i) => (
              <ProductCard key={r.slug} product={r} index={i} />
            ))}
          </div>
        </section>
      )}

      <div className="mt-12">
        <Link
          href="/products"
          className="group inline-flex items-center gap-1.5 font-semibold text-primary transition-colors duration-300 hover:text-primary-light"
        >
          <ArrowLeft
            className="h-4 w-4 transition-transform duration-300 group-hover:-translate-x-1"
            aria-hidden="true"
          />
          Back to Products
        </Link>
      </div>
    </div>
  );
}
