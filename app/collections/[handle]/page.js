import { notFound } from "next/navigation";
import ProductBrowser from "@/components/ProductBrowser";
import { getCollection } from "@/lib/shopify";

export const revalidate = 300;

export async function generateMetadata({ params }) {
  const c = await getCollection(params.handle, { first: 1 });
  if (!c) return { title: "Collection" };
  return {
    title: c.title,
    description: `Shop ${c.title} at ProChimps Malta — great prices, trusted brands and fast delivery. Cash on Delivery available.`,
  };
}

export default async function CollectionPage({ params }) {
  const c = await getCollection(params.handle, { first: 250 });
  if (!c) notFound();

  return (
    <div className="max-w-container mx-auto px-4 py-8">
      <nav className="text-xs text-brand-muted mb-3">
        <span>Home</span> <span className="mx-1">/</span>
        <span>Collections</span> <span className="mx-1">/</span>
        <span className="text-brand-ink font-medium">{c.title}</span>
      </nav>

      <div className="rounded-2xl brand-gradient text-white px-6 sm:px-10 py-8 mb-8">
        <h1 className="text-2xl sm:text-3xl font-bold">{c.title}</h1>
        <p className="text-white/90 text-sm mt-1">{c.products.length} products available</p>
      </div>

      <ProductBrowser products={c.products} />
    </div>
  );
}
