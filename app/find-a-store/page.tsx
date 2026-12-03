import { catalog } from "@/lib/catalog";
import StoreFinder from "@/components/StoreFinder";

export const metadata = { title: "Find a Store — Herbal Power Wholesale" };

export default async function FindAStorePage() {
  const stores = await catalog.getStores();
  return (
    <div className="mx-auto max-w-5xl px-4 py-8">
      <h1 className="text-3xl font-extrabold text-primary-dark">Find a Store</h1>
      <p className="mb-6 mt-3 text-muted">
        Search by city to find a Herbal Power partner store near you. Retail customers can buy from these stores;
        practitioners and stores order wholesale through the Practitioner Portal.
      </p>
      <StoreFinder stores={stores} />
    </div>
  );
}
