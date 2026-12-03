# Herbal Power Wholesale

B2B wholesale landing page and product catalog for **Herbal Power Wholesale** — *Trusted by Professionals*.
Built for practitioners (hakeems/doctors), clinics, pharmacies and partner stores across Pakistan.

## Features

- **Hero carousel** — auto-rotating slides (desktop + mobile images per slide), pauses on hover, arrows/dots navigation, CTA revealed on hover on desktop and always visible on touch devices, Urdu practitioner callout
- **Product catalog** — data-driven catalog with live search and category filtering, product detail pages (price, size, MOQ, stock status, ingredients, usage, DRAP number)
- **Find a Store** — partner store directory with city/name search
- **Regulatory Documents** — DRAP and quality documents with view/download links
- **Video Library, FAQs (accordion), About, Contact** pages
- **Practitioner Portal / Cart entry points** (portal ordering is a later phase)
- Fully responsive, verified with rendered screenshots at 1440px / 390px / 360px with no horizontal overflow

## Tech Stack

- [Next.js 16](https://nextjs.org) (App Router) + React 19
- TypeScript
- Tailwind CSS v4 with a semantic design-token theme (CSS variables — deep green / gold / cream)
- No database or environment variables required in the current phase

## Run Locally

**Prerequisites:** Node.js 20 or newer, npm.

```bash
# 1. Install dependencies
npm install

# 2. Start the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

**Production build (exactly what Vercel runs):**

```bash
npm run build
npm run start
```

Other scripts: `npm run lint` (ESLint), `npx tsc --noEmit` (type check).

## Deploy on Vercel

No configuration or environment variables are needed.

1. Push this repository to GitHub.
2. In Vercel: **Add New → Project → Import** the repository.
3. Keep the detected Next.js defaults (build command `npm run build`) and deploy.
4. Every push to the default branch creates a production deployment; other branches get preview URLs.

## Project Structure

```
app/                  Routes (home, products, find-a-store, documents, videos, faqs, about, contact, portal, cart)
components/           UI components (Header, HeroCarousel, ProductCard, StoreFinder, Footer, ...)
lib/catalog/          Catalog data layer — see "Content & CMS" below
data/                 Static page copy (JSON) and CMS seed collections (data/cms/)
public/images/        Product photos, hero images (desktop + mobile), logo (SVG)
public/documents/     Regulatory PDFs
```

## Content & CMS

All dynamic content is served through **one data layer**: `lib/catalog/` exposes a typed
`CatalogAdapter` (`getProducts`, `getProductBySlug`, `getCategories`, `getHeroSlides`,
`getStores`, `getDocuments`, `getVideos`, `getFaqs`, `getSiteConfig`).

Today the adapter is backed by local seed data (`lib/catalog/seed.ts` + `data/cms/*.json`).
To move to a CMS — **Payload CMS or a custom-built admin portal** — implement the same
adapter against that backend. **No UI code changes are needed.**

Content that the client manages from the CMS:

| Content | Where it lives today |
| --- | --- |
| Products, categories, prices, images | `lib/catalog/seed.ts` |
| Hero slides (desktop + mobile image, headline, CTA) | `lib/catalog/seed.ts` |
| Stores | `data/cms/stores.json` |
| Regulatory documents (PDFs) | `data/cms/documents.json` + `public/documents/` |
| FAQs | `data/cms/faqs.json` |
| Logo, brand, social links | `data/cms/site-config.json` |

Static page text lives in JSON files under `data/` — edit the JSON, not the components.

## Notes

- Seed content (store phone numbers, social handles, regulatory PDFs, Rs 300/piece prices)
  is **placeholder data** for preview, to be replaced with the client's real data via the CMS.
- Product and hero imagery was generated for this preview from the client's reference design.
- Design tokens live in `app/globals.css`; components use token classes only
  (`bg-primary`, `text-accent`, `bg-cream`, ...), never raw hex values.
- Motion: crossfading hero carousel (Ken Burns zoom, staggered content fade-up),
  scroll-reveal sections, and hover transitions throughout; all icons are Lucide
  (no emoji); `prefers-reduced-motion` is respected.
- Urdu text uses **Noto Nastaliq Urdu**, self-hosted via `next/font/local`
  (`app/fonts/`, restored from its `.b64` copy by the same decode hook as the images)
  with line-height 2 so the Nastaliq script never clips.
