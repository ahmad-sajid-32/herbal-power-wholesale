import { catalog } from "@/lib/catalog";
import StoreFinder from "@/components/StoreFinder";
import Reveal from "@/components/Reveal";

export const metadata = { title: "Find a Store — Herbal Power Wholesale" };

export default async function FindAStorePage() {
  const stores = await catalog.getStores();
  return (
    <div className="w-full px-4 py-8 sm:px-6 lg:px-10 2xl:px-16">
      <Reveal>
        <h1 className="text-3xl font-extrabold text-primary-dark">Find a Store</h1>
        <div aria-hidden="true" className="mt-3 h-1 w-14 rounded-full bg-accent" />
        <p className="mb-6 mt-3 max-w-3xl text-muted">
          Search by city to find a Herbal Power partner store near you. Retail customers can buy from these stores;
          practitioners and stores order wholesale through the Practitioner Portal.
        </p>
      </Reveal>
      <StoreFinder stores={stores} />
    </div>
  );
}
