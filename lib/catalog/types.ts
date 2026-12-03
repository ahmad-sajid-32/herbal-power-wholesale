export interface Product {
  slug: string;
  name: string;
  urduName?: string;
  category: string;
  price: number;
  unit: string;
  size: string;
  image?: string;
  /** Photo gallery for the detail page, main image first. Supplied by the CMS
   *  when one is connected; the seed adapter lists the generated set. */
  gallery: string[];
  shortBenefit: string;
  description: string;
  ingredients: string;
  usage: string;
  drapRegNo?: string;
  stockStatus: "in-stock" | "low-stock" | "out-of-stock";
  moq: number;
  featured: boolean;
  active: boolean;
}

export interface Category {
  slug: string;
  name: string;
}

export interface HeroSlide {
  id: string;
  headline: string;
  /** Optional second headline line, rendered in accent gold under the headline. */
  headlineAccent?: string;
  subHeadline: string;
  urduCallout?: string;
  ctaLabel: string;
  ctaHref: string;
  /** CMS-managed slide imagery — client can swap these without code changes. */
  imageDesktop: string;
  imageMobile: string;
}

export interface Store {
  slug: string;
  city: string;
  name: string;
  address: string;
  phone: string;
  hours?: string;
  /** Explicit Google Maps link supplied via the CMS. When absent, the store
   *  card shows a muted "Location link coming soon" fallback instead of a
   *  directions link. */
  mapUrl?: string;
  /** Approximate area-level coordinates for the embedded map. When absent,
   *  the map panel renders a fallback panel (name, address, call button)
   *  instead of an iframe. */
  coordinates?: { lat: number; lng: number };
}

export interface RegulatoryDocument {
  slug: string;
  title: string;
  pdf?: string;
  issuingBody: string;
  /** Optional one-line summary shown under the title in the documents library. */
  description?: string;
}

export interface VideoItem {
  slug: string;
  title: string;
  /** YouTube video ID; absent until the client publishes the video — the UI
   *  then shows the cover with a "Coming Soon" state instead of a player. */
  youtubeId?: string;
  /** Library grouping used by the filter pills (e.g. "Product Guides"). */
  category?: string;
  /** Runtime label (e.g. "4:32"); only shown when the data carries it. */
  duration?: string;
  /** 16:9 cover image used until (and unless) a YouTube thumbnail exists. */
  thumbnail?: string;
}

export interface Faq {
  question: string;
  answer: string;
}

export interface SocialLink {
  platform: string;
  label: string;
  url: string;
}

export interface SiteConfig {
  brandName: string;
  tagline: string;
  /** Trust badges shared by every hero slide (kept in site config so all slides stay consistent). */
  heroBadges: string[];
  /** Right-side image for the Find a Store banner (fades into the green). */
  storesHeroImage: string;
  /** Right-side banner images for the FAQs / About / Contact / Portal /
   *  Documents / Videos pages, same fade-into-green treatment as the store
   *  banner. Optional: a page simply renders its plain banner when the CMS
   *  carries no image. */
  faqsHeroImage?: string;
  aboutHeroImage?: string;
  contactHeroImage?: string;
  portalHeroImage?: string;
  documentsHeroImage?: string;
  videosHeroImage?: string;
  logoDesktop: string;
  logoMobile: string;
  logoIcon: string;
  /** Cream logo variant for use on deep-green surfaces (mobile menu). */
  logoLight: string;
  /** Header utility-strip contact details. */
  phone: string;
  hours: string;
  stripTagline: string;
  socials: SocialLink[];
}

export interface CatalogAdapter {
  getProducts(): Promise<Product[]>;
  getProductBySlug(slug: string): Promise<Product | undefined>;
  getCategories(): Promise<Category[]>;
  getHeroSlides(): Promise<HeroSlide[]>;
  getStores(): Promise<Store[]>;
  getDocuments(): Promise<RegulatoryDocument[]>;
  getVideos(): Promise<VideoItem[]>;
  getFaqs(): Promise<Faq[]>;
  getSiteConfig(): Promise<SiteConfig>;
}
