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
    gallery: [image],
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
  base({ slug: "herbal-liver-care", name: "Herbal Liver Care", category: "Liver Care", shortBenefit: "Daily support for healthy liver function.", featured: true }),
  base({ slug: "herbal-sugar-control", name: "Herbal Sugar Control", category: "Sugar Care", shortBenefit: "Helps practitioners support balanced sugar routines.", featured: true }),
  base({ slug: "herbal-immunity-boost", name: "Herbal Immunity Boost", category: "Immunity", shortBenefit: "Herbal support for everyday immunity.", featured: true }),
  base({ slug: "herbal-weight-balance", name: "Herbal Weight Balance", category: "Weight Care", shortBenefit: "Supports a balanced weight-management routine.", featured: true }),
  base({ slug: "herbal-joint-support", name: "Herbal Joint Support", category: "Joint Care", shortBenefit: "Support for comfortable joints and mobility.", featured: true }),
  base({ slug: "alginis-plus", name: "Alginis Plus", category: "Muscles Wellness", shortBenefit: "For Muscles Wellness.", size: "7ml", price: 300, featured: true }),
  base({ slug: "nigo-clove-oil", name: "Nigo Clove Oil", category: "Herbal Oils", shortBenefit: "Traditional clove oil — 1x1x1 pack.", size: "7ml", featured: true }),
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
    headline: "Premium Herbal Products for Better Health",
    subHeadline: "Trusted Quality • Wholesale Benefits",
    urduCallout: "معالجین کے لیے بہترین سہولت — پہلے نتیجہ دیکھیں، پھر ادائیگی کریں!",
    ctaLabel: "Explore Our Products",
    ctaHref: "/products",
    featuredProductSlugs: ["alginis-plus", "nigo-clove-oil"],
    badges: ["100% Genuine Products", "DRAP Approved", "Partner with Confidence"],
    imageDesktop: "/images/hero/hero-1-desktop.jpg",
    imageMobile: "/images/hero/hero-1-mobile.jpg",
  },
  {
    id: "practitioner-network",
    headline: "Wholesale Benefits for Practitioners & Stores",
    subHeadline: "Special prices inside the Practitioner Portal",
    urduCallout: "معالجین کے لیے بہترین سہولت",
    ctaLabel: "Access Portal",
    ctaHref: "/portal",
    featuredProductSlugs: ["herbal-liver-care", "herbal-immunity-boost"],
    badges: ["100% Genuine Products", "Fast & Reliable Delivery"],
    imageDesktop: "/images/hero/hero-2-desktop.jpg",
    imageMobile: "/images/hero/hero-2-mobile.jpg",
  },
  {
    id: "catalog",
    headline: "A Growing Herbal Catalog, One Trusted Source",
    subHeadline: "Browse the full catalog and view product details",
    ctaLabel: "View All Products",
    ctaHref: "/products",
    featuredProductSlugs: ["herbal-sugar-control", "herbal-joint-support"],
    badges: ["DRAP Approved", "Partner with Confidence"],
    imageDesktop: "/images/hero/hero-3-desktop.jpg",
    imageMobile: "/images/hero/hero-3-mobile.jpg",
  },
];

export const stores: Store[] = cmsStores as Store[];
export const documents: RegulatoryDocument[] = cmsDocuments as RegulatoryDocument[];
export const videos: VideoItem[] = [
  { slug: "product-intro", title: "Product & Treatment Guidance Videos" },
];
export const faqs: Faq[] = cmsFaqs as Faq[];

export const siteConfig: SiteConfig = {
  brandName: cmsSiteConfig.brand.name,
  tagline: cmsSiteConfig.brand.tagline,
  logoDesktop: cmsSiteConfig.brand.logoDesktop,
  logoMobile: cmsSiteConfig.brand.logoMobile,
  logoIcon: cmsSiteConfig.brand.logoIcon,
  socials: cmsSiteConfig.socials as SiteConfig["socials"],
};
