import { catalog } from "@/lib/catalog";
import DocumentsLibrary from "@/components/DocumentsLibrary";

export const metadata = { title: "Regulatory Documents — Herbal Power Wholesale" };

export default async function DocumentsPage() {
  const [docs, config] = await Promise.all([catalog.getDocuments(), catalog.getSiteConfig()]);
  return <DocumentsLibrary documents={docs} heroImage={config.documentsHeroImage} />;
}
