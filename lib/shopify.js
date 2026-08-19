import seed from "./seed-data.json";

const DOMAIN = process.env.SHOPIFY_STORE_DOMAIN;
const TOKEN = process.env.SHOPIFY_STOREFRONT_TOKEN;
const API_VERSION = process.env.SHOPIFY_API_VERSION || "2024-07";
const USE_API = Boolean(DOMAIN && TOKEN);

export const CURRENCY = seed.shop.currency || "EUR";
export const SHOP = seed.shop;

/* ------------------------------------------------------------------ */
/*  Storefront API helper                                              */
/* ------------------------------------------------------------------ */
async function shopifyFetch(query, variables = {}) {
  const endpoint = `https://${DOMAIN}/api/${API_VERSION}/graphql.json`;
  const res = await fetch(endpoint, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "X-Shopify-Storefront-Access-Token": TOKEN,
    },
    body: JSON.stringify({ query, variables }),
    // Revalidate product data periodically (ISR-friendly).
    next: { revalidate: 300 },
  });
  if (!res.ok) throw new Error(`Shopify API error ${res.status}`);
  const json = await res.json();
  if (json.errors) throw new Error(JSON.stringify(json.errors));
  return json.data;
}

/* ------------------------------------------------------------------ */
/*  Normalizers (Storefront API -> app shape)                          */
/* ------------------------------------------------------------------ */
function normNode(node) {
  const v = node.variants?.edges?.[0]?.node;
  const price = node.priceRange?.minVariantPrice?.amount ?? v?.price?.amount;
  return {
    title: node.title,
    handle: node.handle,
    image: node.featuredImage?.url || node.images?.edges?.[0]?.node?.url || null,
    price: price != null ? Number(price) : null,
    compareAt: v?.compareAtPrice?.amount ? Number(v.compareAtPrice.amount) : null,
    available: node.availableForSale ?? true,
    vendor: node.vendor || "",
  };
}

/* ------------------------------------------------------------------ */
/*  Seed helpers                                                       */
/* ------------------------------------------------------------------ */
function seedAllProducts() {
  const map = new Map();
  for (const key of Object.keys(seed.collections)) {
    for (const p of seed.collections[key].products) {
      if (!map.has(p.handle)) map.set(p.handle, p);
    }
  }
  return Array.from(map.values());
}

function seedFindCard(handle) {
  for (const key of Object.keys(seed.collections)) {
    const hit = seed.collections[key].products.find((p) => p.handle === handle);
    if (hit) return hit;
  }
  return null;
}

/* ------------------------------------------------------------------ */
/*  Public API                                                         */
/* ------------------------------------------------------------------ */
export function getMenu() {
  return seed.menu;
}

export function isLive() {
  return USE_API;
}

const CARD_FIELDS = `
  title
  handle
  vendor
  availableForSale
  featuredImage { url altText }
  priceRange { minVariantPrice { amount currencyCode } }
  variants(first: 1) { edges { node { price { amount } compareAtPrice { amount } } } }
`;

export async function getCollection(handle, { sortKey = "BEST_SELLING", reverse = false, first = 50 } = {}) {
  if (USE_API) {
    try {
      const data = await shopifyFetch(
        `query C($handle: String!, $first: Int!, $sortKey: ProductCollectionSortKeys, $reverse: Boolean) {
          collection(handle: $handle) {
            title
            handle
            products(first: $first, sortKey: $sortKey, reverse: $reverse) {
              edges { node { ${CARD_FIELDS} } }
            }
          }
        }`,
        { handle, first, sortKey, reverse }
      );
      if (!data.collection) return null;
      return {
        title: data.collection.title,
        handle: data.collection.handle,
        products: data.collection.products.edges.map((e) => normNode(e.node)),
      };
    } catch (e) {
      // fall through to seed
    }
  }
  const c = seed.collections[handle];
  if (!c) return null;
  return { title: c.title, handle: c.handle, products: [...c.products] };
}

export async function getAllProducts({ first = 100 } = {}) {
  if (USE_API) {
    try {
      const data = await shopifyFetch(
        `query All($first: Int!) {
          products(first: $first, sortKey: BEST_SELLING) {
            edges { node { ${CARD_FIELDS} } }
          }
        }`,
        { first }
      );
      return data.products.edges.map((e) => normNode(e.node));
    } catch (e) {
      // fall through
    }
  }
  return seedAllProducts();
}

export async function getProduct(handle) {
  if (USE_API) {
    try {
      const data = await shopifyFetch(
        `query P($handle: String!) {
          product(handle: $handle) {
            title
            handle
            vendor
            productType
            descriptionHtml
            availableForSale
            images(first: 8) { edges { node { url altText } } }
            priceRange { minVariantPrice { amount currencyCode } }
            variants(first: 1) { edges { node { id price { amount } compareAtPrice { amount } availableForSale } } }
          }
        }`,
        { handle }
      );
      const p = data.product;
      if (!p) return null;
      const v = p.variants.edges[0]?.node;
      return {
        title: p.title,
        handle: p.handle,
        vendor: p.vendor,
        productType: p.productType,
        descriptionHtml: p.descriptionHtml,
        available: p.availableForSale,
        images: p.images.edges.map((e) => e.node.url),
        price: Number(p.priceRange.minVariantPrice.amount),
        compareAt: v?.compareAtPrice?.amount ? Number(v.compareAtPrice.amount) : null,
        variantId: v?.id || null,
      };
    } catch (e) {
      // fall through to seed
    }
  }

  // Seed detail (full where available, otherwise synthesized from card)
  const full = seed.productDetails[handle];
  if (full) return { ...full, variantId: null };
  const card = seedFindCard(handle);
  if (!card) return null;
  return {
    title: card.title,
    handle: card.handle,
    vendor: card.vendor || "",
    productType: "",
    descriptionHtml:
      "<p>Full product details are loaded live from Shopify once your Storefront API token is connected. " +
      "This is a preview using sample catalogue data.</p>",
    available: card.available,
    images: [card.image],
    price: card.price,
    compareAt: card.compareAt,
    variantId: null,
  };
}

/* Homepage helper: fetch several collections for the section rows. */
export async function getHomepageSections() {
  const defs = [
    { key: "combo-offers", label: "Best Combo Offers", href: "/collections/combo-offers" },
    { key: "new-arrivals", label: "Featured Products", href: "/collections/new-arrivals" },
    { key: "kitchen-and-home-appliances", label: "Kitchen & Home Appliances", href: "/collections/kitchen-and-home-appliances" },
    { key: "air-conditioner-fans-1", label: "Air Conditioners & Fans", href: "/collections/air-conditioner-fans-1" },
    { key: "televisions-malta", label: "Televisions", href: "/collections/televisions-malta" },
    { key: "refrigerators", label: "Fridge & Freezers", href: "/collections/refrigerators" },
    { key: "white-goods", label: "Washing Machines & Tumble Dryers", href: "/collections/white-goods" },
  ];
  const sections = [];
  for (const d of defs) {
    const c = await getCollection(d.key, { first: 12 });
    if (c && c.products.length) {
      sections.push({ label: d.label, href: d.href, products: c.products.slice(0, 10) });
    }
  }
  return sections;
}
