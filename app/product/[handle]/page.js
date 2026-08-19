import { notFound } from "next/navigation";
import ProductGallery from "@/components/ProductGallery";
import BuyBox from "@/components/BuyBox";
import ProductRail from "@/components/ProductRail";
import { getProduct, getAllProducts } from "@/lib/shopify";

export const revalidate = 300;

export async function generateMetadata({ params }) {
  const p = await getProduct(params.handle);
  if (!p) return { title: "Product" };
  const plain = (p.descriptionHtml || "").replace(/<[^>]+>/g, "").slice(0, 155);
  return {
    title: p.title,
    description: plain || `Buy ${p.title} at ProChimps Malta.`,
    openGraph: { title: p.title, images: p.images?.[0] ? [p.images[0]] : [] },
  };
}

export default async function ProductPage({ params }) {
  const p = await getProduct(params.handle);
  if (!p) notFound();

  const all = await getAllProducts({ first: 40 });
  const related = all.filter((x) => x.handle !== p.handle).slice(0, 10);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: p.title,
    image: p.images,
    brand: p.vendor || "ProChimps",
    offers: {
      "@type": "Offer",
      price: p.price,
      priceCurrency: "EUR",
      availability: p.available ? "https://schema.org/InStock" : "https://schema.org/OutOfStock",
    },
  };

  return (
    <div className="max-w-container mx-auto px-4 py-8">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <nav className="text-xs text-brand-muted mb-5">
        <span>Home</span> <span className="mx-1">/</span>
        <span>Products</span> <span className="mx-1">/</span>
        <span className="text-brand-ink font-medium line-clamp-1 inline">{p.title}</span>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
        <ProductGallery images={p.images} title={p.title} />
        <div>
          {p.vendor ? <span className="text-xs font-semibold uppercase tracking-wide text-brand-orange">{p.vendor}</span> : null}
          <h1 className="text-2xl sm:text-3xl font-bold text-brand-ink mt-1 mb-4 leading-snug">{p.title}</h1>
          <BuyBox product={p} />
        </div>
      </div>

      {/* Description */}
      <div className="mt-12 grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <h2 className="text-xl font-bold text-brand-ink mb-4">Product Details</h2>
          <div className="rte" dangerouslySetInnerHTML={{ __html: p.descriptionHtml || "" }} />
        </div>
        <aside className="rounded-xl border border-brand-line p-5 h-fit bg-brand-cream/40">
          <h3 className="font-bold text-brand-ink mb-3">Why buy from ProChimps</h3>
          <ul className="space-y-2.5 text-sm text-brand-muted">
            <li>✔ Island-wide delivery in Malta</li>
            <li>✔ Cash on Delivery available</li>
            <li>✔ Secure card & Google Pay checkout</li>
            <li>✔ Manufacturer warranty included</li>
            <li>✔ Local after-sales support</li>
          </ul>
        </aside>
      </div>

      <div className="mt-8">
        <ProductRail label="You May Also Like" href="/products" products={related} />
      </div>
    </div>
  );
}
