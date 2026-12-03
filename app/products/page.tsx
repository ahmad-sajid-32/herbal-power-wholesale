import { catalog } from "@/lib/catalog";
import CatalogBrowser from "@/components/CatalogBrowser";

export const instant = false;
export const metadata = { title: "Products — Herbal Power Wholesale" };

export default async function ProductsPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const { q } = await searchParams;
  const [products, categories, config] = await Promise.all([
    catalog.getProducts(),
    catalog.getCategories(),
    catalog.getSiteConfig(),
  ]);
  return (
    <CatalogBrowser
      products={products}
      categories={categories}
      phone={config.phone}
      initialQuery={q ?? ""}
    />
  );
}
