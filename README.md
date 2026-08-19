# ProChimps Storefront (Next.js + Shopify)

A custom, SEO-friendly storefront for **prochimps.com** (Malta) built with **Next.js 14**,
**Tailwind CSS** and the **Shopify Storefront API**. It reads products, collections and prices
directly from your Shopify store and organises everything by category.

## Features

- Homepage with hero, category tiles, and section rows: Best Combo Offers, Featured Products,
  Best Sellers, Kitchen & Home Appliances, Air Conditioners & Fans, TVs, Fridge & Freezers,
  Washing Machines & Tumble Dryers — each with a **View All** link.
- Menu: All Products, Combo Offers, Kitchen & Home Appliances, Air Conditioners & Fans,
  Air Fryers, Washing Machines & Tumble Dryers, Fridge & Freezers.
- **All Products** page and per-category pages with **filters** (availability, price bands, brand)
  and sorting.
- **Product detail** page pulling title, images, price, description and stock from Shopify,
  with a checkout UI offering **Cash on Delivery**, **Pay by Card** and **Google Pay**
  (payment processing is scaffolded, ready to wire — see below).
- SEO: per-page metadata, Product structured data (JSON-LD), semantic markup.
- Fully responsive, brand colours from the ProChimps logo (orange gradient + dark slate).

## Quick start

```bash
npm install
cp .env.example .env      # then fill in your Storefront token (see below)
npm run dev               # http://localhost:3000
```

Without a token the site renders from bundled **sample data** (`lib/seed-data.json`) so you can
preview the design immediately. Add the token to switch to your **live** catalogue.

## Connect your live Shopify catalogue (2 minutes)

1. In Shopify admin go to **Settings → Apps and sales channels → Develop apps**.
2. Click **Create an app** (name it e.g. "Headless Storefront"), then **Configure Storefront API scopes**.
3. Enable at least: `unauthenticated_read_product_listings`, `unauthenticated_read_product_inventory`,
   `unauthenticated_read_product_pickup_locations` (products/collections read access).
4. **Install** the app, then open the **API credentials** tab and copy the
   **Storefront API access token**.
5. Put it in `.env`:

```
SHOPIFY_STORE_DOMAIN=prochimps.com
SHOPIFY_STOREFRONT_TOKEN=your_token_here
SHOPIFY_API_VERSION=2024-07
```

Restart `npm run dev`. The homepage, category pages, filters and product pages now read live data.

## Deploy to Vercel

1. Push this folder to a Git repo (GitHub/GitLab).
2. Import it in [vercel.com](https://vercel.com) — framework auto-detected as Next.js.
3. Add the three environment variables above in **Project → Settings → Environment Variables**.
4. Deploy. Point `prochimps.com` (or a subdomain) at Vercel when ready.

> Tip: In `next.config.mjs` you can set `images.unoptimized: false` on Vercel to enable
> Next.js image optimization for faster loads.

## Wiring up payments later

The checkout UI in `components/BuyBox.js` already has the three flows laid out. To make them live:

- **Cash on Delivery** — on submit, POST the customer details to a Next.js route handler
  (`app/api/orders/route.js`) that calls the Shopify Admin API `orderCreate` mutation with
  `financialStatus: PENDING`. Keep the Admin token server-side only.
- **Card (Stripe)** — add `@stripe/stripe-js` + Stripe Elements, create a PaymentIntent in a
  route handler, confirm on the client, then create the paid order in Shopify.
- **Google Pay** — comes free with Stripe via the Payment Request Button; same server flow as card.

## Project structure

```
app/                     Routes (App Router)
  page.js                Homepage
  products/page.js       All products + filters
  collections/[handle]/  Category pages
  product/[handle]/      Product detail + checkout UI
components/               Header, Footer, Hero, ProductRail, ProductCard, ProductBrowser, BuyBox …
lib/shopify.js           Storefront API client (+ sample-data fallback)
lib/seed-data.json       Sample catalogue used when no token is set
lib/format.js            Price / discount helpers
```
