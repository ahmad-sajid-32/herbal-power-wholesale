import { catalog } from "@/lib/catalog";
import CartView from "@/components/CartView";

export const metadata = { title: "Cart — Herbal Power Wholesale" };

export default async function CartPage() {
  const products = await catalog.getProducts();
  return <CartView products={products} />;
}
