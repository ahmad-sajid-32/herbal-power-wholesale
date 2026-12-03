import { catalog } from "@/lib/catalog";
import FaqExplorer from "@/components/FaqExplorer";

export const metadata = { title: "FAQs — Herbal Power Wholesale" };

export default async function FaqsPage() {
  const [faqs, config] = await Promise.all([catalog.getFaqs(), catalog.getSiteConfig()]);
  const whatsapp = config.socials.find((s) => s.platform === "whatsapp");
  return (
    <FaqExplorer
      faqs={faqs}
      heroImage={config.faqsHeroImage}
      phone={config.phone}
      hours={config.hours}
      whatsappUrl={whatsapp?.url}
    />
  );
}
