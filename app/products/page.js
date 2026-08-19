import ProductBrowser from "@/components/ProductBrowser";
import { getAllProducts } from "@/lib/shopify";

export const revalidate = 300;

export const metadata = {
  title: "All Products",
  description: "Browse the full ProChimps catalogue — appliances, ACs, TVs, fridges and more, with filters by price, brand and availability.",
};

export default async function ProductsPage({ searchParams }) {
  const products = await getAllProducts({ first: 250 });
  const q = searchParams?.q || "";

  return (
    <div className="max-w-container mx-auto px-4 py-8">
      <nav className="text-xs text-brand-muted mb-3">
        <span>Home</span> <span className="mx-1">/</span> <span className="text-brand-ink font-medium">All Products</span>
      </nav>
      <h1 className="text-2xl sm:text-3xl font-bold text-brand-ink mb-1">All Products</h1>
      <p className="text-sm text-brand-muted mb-6">Everything in store — use the filters to narrow things down.</p>
      <ProductBrowser products={products} initialQuery={q} />
    </div>
  );
}
