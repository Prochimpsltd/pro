import Link from "next/link";
import ProductCard from "./ProductCard";

export default function ProductRail({ label, href, products, accent }) {
  if (!products || products.length === 0) return null;
  return (
    <section className="max-w-container mx-auto px-4 py-8">
      <div className="flex items-end justify-between mb-5">
        <div className="flex items-center gap-3">
          <span className="w-1.5 h-7 rounded-full brand-gradient" />
          <h2 className="text-xl sm:text-2xl font-bold text-brand-ink">{label}</h2>
        </div>
        {href && (
          <Link
            href={href}
            className="text-sm font-semibold text-brand-orange hover:text-brand-red flex items-center gap-1 shrink-0"
          >
            View All
            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="5" y1="12" x2="19" y2="12" /><polyline points="12 5 19 12 12 19" /></svg>
          </Link>
        )}
      </div>

      {/* Mobile: horizontal scroll. Desktop: grid */}
      <div className="flex gap-4 overflow-x-auto no-scrollbar pb-2 sm:hidden -mx-1 px-1">
        {products.map((p) => (
          <div key={p.handle} className="w-[46%] shrink-0">
            <ProductCard product={p} />
          </div>
        ))}
      </div>
      <div className="hidden sm:grid grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
        {products.slice(0, 10).map((p) => (
          <ProductCard key={p.handle} product={p} />
        ))}
      </div>
    </section>
  );
}
