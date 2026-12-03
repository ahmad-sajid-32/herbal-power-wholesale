import type {
  Product,
  Category,
  HeroSlide,
  Store,
  RegulatoryDocument,
  VideoItem,
  Faq,
  SiteConfig,
} from "./types";
// CMS seed content (Phase 1). These JSON files stand in for the CMS collections:
// when Payload or a custom portal is connected, the adapter in index.ts returns
// the same shapes from that source and these files are no longer read.
import cmsFaqs from "@/data/cms/faqs.json";
import cmsStores from "@/data/cms/stores.json";
import cmsDocuments from "@/data/cms/documents.json";
import cmsSiteConfig from "@/data/cms/site-config.json";

const base = (
  p: Partial<Product> & Pick<Product, "slug" | "name" | "category" | "shortBenefit">,
): Product => {
  const image = `/images/products/${p.slug}.jpg`;
  return {
    price: 300,
    unit: "Piece",
    size: "Standard pack",
    image,
    // Gallery: main photo + ingredient detail + in-context shot. When the CMS
    // is connected, the adapter returns whatever gallery the client uploads —
    // these seed paths are simply the generated set for each product.
    gallery: [image, `/images/products/${p.slug}-gallery-2.jpg`, `/images/products/${p.slug}-gallery-3.jpg`],
    description: p.shortBenefit,
    ingredients: "Herbal ingredients — full list to be confirmed by the client.",
    usage: "Use as directed by a qualified practitioner.",
    stockStatus: "in-stock",
    moq: 12,
    featured: false,
    active: true,
    ...p,
  };
};

export const products: Product[] = [
  base({ slug: "alginis-plus", name: "Alginis Plus", category: "Muscles Wellness", shortBenefit: "For Muscles Wellness.", size: "7ml", price: 300, featured: true }),
  base({ slug: "nigo-clove-oil", name: "Nigo Clove Oil", category: "Herbal Oils", shortBenefit: "Traditional clove oil — 1x1x1 pack.", size: "7ml", featured: true }),
  base({ slug: "herbal-liver-care", name: "Herbal Liver Care", category: "Liver Care", shortBenefit: "Daily support for healthy liver function.", featured: true }),
  base({ slug: "herbal-sugar-control", name: "Herbal Sugar Control", category: "Sugar Care", shortBenefit: "Helps practitioners support balanced sugar routines." }),
  base({ slug: "herbal-immunity-boost", name: "Herbal Immunity Boost", category: "Immunity", shortBenefit: "Herbal support for everyday immunity." }),
  base({ slug: "herbal-weight-balance", name: "Herbal Weight Balance", category: "Weight Care", shortBenefit: "Supports a balanced weight-management routine." }),
  base({ slug: "herbal-joint-support", name: "Herbal Joint Support", category: "Joint Care", shortBenefit: "Support for comfortable joints and mobility." }),
];

export const categories: Category[] = [
  ...new Map(
    products.map((p) => [
      p.category.toLowerCase().replace(/\s+/g, "-"),
      { slug: p.category.toLowerCase().replace(/\s+/g, "-"), name: p.category },
    ]),
  ).values(),
];

export const heroSlides: HeroSlide[] = [
  {
    id: "better-health",
    headline: "Premium Herbal Products",
    headlineAccent: "Wholesale Benefits",
    subHeadline: "Trusted Quality • Wholesale Benefits",
    urduCallout: "معالجین کے لیے بہترین سہولت — پہلے نتیجہ دیکھیں، پھر ادائیگی کریں!",
    ctaLabel: "Explore Our Products",
    ctaHref: "/products",
    imageDesktop: "/images/hero/hero-1-desktop.jpg",
    imageMobile: "/images/hero/hero-1-mobile.jpg",
  },
  {
    id: "practitioner-network",
    headline: "Wholesale Benefits for",
    headlineAccent: "Practitioners & Stores",
    subHeadline: "Special prices inside the Practitioner Portal",
    urduCallout: "معالجین کے لیے بہترین سہولت",
    ctaLabel: "Access Portal",
    ctaHref: "/portal",
    imageDesktop: "/images/hero/hero-2-desktop.jpg",
    imageMobile: "/images/hero/hero-2-mobile.jpg",
  },
  {
    id: "catalog",
    headline: "A Growing Herbal Catalog,",
    headlineAccent: "One Trusted Source",
    subHeadline: "Browse the full catalog and view product details",
    ctaLabel: "View All Products",
    ctaHref: "/products",
    imageDesktop: "/images/hero/hero-3-desktop.jpg",
    imageMobile: "/images/hero/hero-3-mobile.jpg",
  },
];

export const stores: Store[] = cmsStores as Store[];
export const documents: RegulatoryDocument[] = cmsDocuments as RegulatoryDocument[];
export const videos: VideoItem[] = [
  {
    slug: "product-intro",
    title: "Product & Treatment Guidance Videos",
    category: "Product Guides",
    thumbnail: "/images/videos/product-intro.jpg",
  },
];
export const faqs: Faq[] = cmsFaqs as Faq[];

export const siteConfig: SiteConfig = {
  brandName: cmsSiteConfig.brand.name,
  tagline: cmsSiteConfig.brand.tagline,
  heroBadges: cmsSiteConfig.heroBadges as string[],
  storesHeroImage: cmsSiteConfig.storesHeroImage,
  faqsHeroImage: cmsSiteConfig.faqsHeroImage,
  aboutHeroImage: cmsSiteConfig.aboutHeroImage,
  contactHeroImage: cmsSiteConfig.contactHeroImage,
  portalHeroImage: cmsSiteConfig.portalHeroImage,
  documentsHeroImage: cmsSiteConfig.documentsHeroImage,
  videosHeroImage: cmsSiteConfig.videosHeroImage,
  logoDesktop: cmsSiteConfig.brand.logoDesktop,
  logoMobile: cmsSiteConfig.brand.logoMobile,
  logoIcon: cmsSiteConfig.brand.logoIcon,
  logoLight: cmsSiteConfig.brand.logoLight,
  phone: cmsSiteConfig.contact.phone,
  hours: cmsSiteConfig.contact.hours,
  stripTagline: cmsSiteConfig.contact.stripTagline,
  socials: cmsSiteConfig.socials as SiteConfig["socials"],
};
