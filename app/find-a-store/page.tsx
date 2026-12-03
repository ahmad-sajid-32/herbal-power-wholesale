import { catalog } from "@/lib/catalog";
import StoreLocator from "@/components/StoreLocator";

export const metadata = { title: "Find a Store — Herbal Power Wholesale" };

export default async function FindAStorePage() {
  const stores = await catalog.getStores();
  return <StoreLocator stores={stores} />;
}
