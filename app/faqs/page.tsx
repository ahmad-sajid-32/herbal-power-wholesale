import { catalog } from "@/lib/catalog";
import FaqExplorer from "@/components/FaqExplorer";

export const metadata = { title: "FAQs — Herbal Power Wholesale" };

export default async function FaqsPage() {
  const faqs = await catalog.getFaqs();
  return <FaqExplorer faqs={faqs} />;
}
