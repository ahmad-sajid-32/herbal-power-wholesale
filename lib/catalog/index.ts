import type { CatalogAdapter } from "./types";
import {
  products,
  categories,
  heroSlides,
  stores,
  documents,
  videos,
  faqs,
  siteConfig,
} from "./seed";
// Seed adapter (Phase 1). To switch to Payload or a custom portal API,
// implement CatalogAdapter against that source here — no UI changes needed.
export const catalog: CatalogAdapter = {
  async getProducts() {
    return products.filter((p) => p.active);
  },
  async getProductBySlug(slug) {
    return products.find((p) => p.slug === slug && p.active);
  },
  async getCategories() {
    return categories;
  },
  async getHeroSlides() {
    return heroSlides;
  },
  async getStores() {
    return stores;
  },
  async getDocuments() {
    return documents;
  },
  async getVideos() {
    return videos;
  },
  async getFaqs() {
    return faqs;
  },
  async getSiteConfig() {
    return siteConfig;
  },
};
export * from "./types";
