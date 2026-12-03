import { catalog } from "@/lib/catalog";
import DocumentsLibrary from "@/components/DocumentsLibrary";

export const metadata = { title: "Regulatory Documents — Herbal Power Wholesale" };

export default async function DocumentsPage() {
  const docs = await catalog.getDocuments();
  return <DocumentsLibrary documents={docs} />;
}
