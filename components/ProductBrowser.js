"use client";

import { useMemo, useState } from "react";
import ProductCard from "./ProductCard";

const SORTS = [
  { key: "featured", label: "Featured" },
  { key: "price-asc", label: "Price: Low to High" },
  { key: "price-desc", label: "Price: High to Low" },
  { key: "discount", label: "Biggest Discount" },
  { key: "name", label: "Name: A–Z" },
];

const PRICE_BANDS = [
  { key: "0-50", label: "Under €50", min: 0, max: 50 },
  { key: "50-100", label: "€50 – €100", min: 50, max: 100 },
  { key: "100-300", label: "€100 – €300", min: 100, max: 300 },
  { key: "300-500", label: "€300 – €500", min: 300, max: 500 },
  { key: "500+", label: "€500 & above", min: 500, max: Infinity },
];

export default function ProductBrowser({ products, initialQuery = "" }) {
  const [q, setQ] = useState(initialQuery);
  const [sort, setSort] = useState("featured");
  const [inStock, setInStock] = useState(false);
  const [onSale, setOnSale] = useState(false);
  const [bands, setBands] = useState([]);
  const [vendors, setVendors] = useState([]);
  const [mobileFilters, setMobileFilters] = useState(false);

  const allVendors = useMemo(() => {
    const set = new Map();
    products.forEach((p) => {
      const v = (p.vendor || "").trim();
      if (v) set.set(v, (set.get(v) || 0) + 1);
    });
    return Array.from(set.entries()).sort((a, b) => b[1] - a[1]).map(([v]) => v);
  }, [products]);

  const filtered = useMemo(() => {
    let list = products.filter((p) => {
      if (q && !p.title.toLowerCase().includes(q.toLowerCase()) && !(p.vendor || "").toLowerCase().includes(q.toLowerCase())) return false;
      if (inStock && !p.available) return false;
      if (onSale && !(p.compareAt && p.compareAt > p.price)) return false;
      if (vendors.length && !vendors.includes(p.vendor)) return false;
      if (bands.length) {
        const match = bands.some((bk) => {
          const b = PRICE_BANDS.find((x) => x.key === bk);
          return b && p.price >= b.min && p.price < b.max;
        });
        if (!match) return false;
      }
      return true;
    });

    switch (sort) {
      case "price-asc": list = [...list].sort((a, b) => a.price - b.price); break;
      case "price-desc": list = [...list].sort((a, b) => b.price - a.price); break;
      case "discount": list = [...list].sort((a, b) => ((b.compareAt || b.price) - b.price) - ((a.compareAt || a.price) - a.price)); break;
      case "name": list = [...list].sort((a, b) => a.title.localeCompare(b.title)); break;
      default: break;
    }
    return list;
  }, [products, q, sort, inStock, onSale, bands, vendors]);

  function toggle(setter, arr, val) {
    setter(arr.includes(val) ? arr.filter((x) => x !== val) : [...arr, val]);
  }
  function clearAll() {
    setQ(""); setInStock(false); setOnSale(false); setBands([]); setVendors([]);
  }

  const FilterPanel = (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="font-bold text-brand-ink">Filters</h3>
        <button onClick={clearAll} className="text-xs text-brand-orange hover:underline">Clear all</button>
      </div>

      <div>
        <h4 className="text-sm font-semibold text-brand-ink mb-2">Availability</h4>
        <label className="flex items-center gap-2 text-sm text-brand-muted py-1 cursor-pointer">
          <input type="checkbox" checked={inStock} onChange={() => setInStock((v) => !v)} className="accent-brand-orange w-4 h-4" />
          In stock only
        </label>
        <label className="flex items-center gap-2 text-sm text-brand-muted py-1 cursor-pointer">
          <input type="checkbox" checked={onSale} onChange={() => setOnSale((v) => !v)} className="accent-brand-orange w-4 h-4" />
          On sale
        </label>
      </div>

      <div>
        <h4 className="text-sm font-semibold text-brand-ink mb-2">Price</h4>
        {PRICE_BANDS.map((b) => (
          <label key={b.key} className="flex items-center gap-2 text-sm text-brand-muted py-1 cursor-pointer">
            <input type="checkbox" checked={bands.includes(b.key)} onChange={() => toggle(setBands, bands, b.key)} className="accent-brand-orange w-4 h-4" />
            {b.label}
          </label>
        ))}
      </div>

      {allVendors.length > 1 && (
        <div>
          <h4 className="text-sm font-semibold text-brand-ink mb-2">Brand</h4>
          <div className="max-h-56 overflow-auto pr-1 no-scrollbar">
            {allVendors.map((v) => (
              <label key={v} className="flex items-center gap-2 text-sm text-brand-muted py-1 cursor-pointer">
                <input type="checkbox" checked={vendors.includes(v)} onChange={() => toggle(setVendors, vendors, v)} className="accent-brand-orange w-4 h-4" />
                {v}
              </label>
            ))}
          </div>
        </div>
      )}
    </div>
  );

  return (
    <div className="grid grid-cols-1 lg:grid-cols-[240px_1fr] gap-8">
      {/* Sidebar (desktop) */}
      <aside className="hidden lg:block">
        <div className="sticky top-40 rounded-xl border border-brand-line p-5 bg-white">{FilterPanel}</div>
      </aside>

      <div>
        {/* Toolbar */}
        <div className="flex flex-wrap items-center gap-3 mb-5">
          <button onClick={() => setMobileFilters(true)} className="lg:hidden inline-flex items-center gap-2 border border-brand-line rounded-full px-4 py-2 text-sm font-medium">
            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><line x1="4" y1="6" x2="20" y2="6" /><line x1="7" y1="12" x2="17" y2="12" /><line x1="10" y1="18" x2="14" y2="18" /></svg>
            Filters
          </button>
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search in results…"
            className="flex-1 min-w-[160px] rounded-full border border-brand-line px-4 py-2 text-sm outline-none focus:border-brand-orange"
          />
          <span className="text-sm text-brand-muted whitespace-nowrap">{filtered.length} products</span>
          <select value={sort} onChange={(e) => setSort(e.target.value)} className="rounded-full border border-brand-line px-4 py-2 text-sm outline-none focus:border-brand-orange bg-white">
            {SORTS.map((s) => <option key={s.key} value={s.key}>{s.label}</option>)}
          </select>
        </div>

        {/* Grid */}
        {filtered.length ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-4 gap-4">
            {filtered.map((p) => <ProductCard key={p.handle} product={p} />)}
          </div>
        ) : (
          <div className="text-center py-20 text-brand-muted">No products match your filters.</div>
        )}
      </div>

      {/* Mobile filter drawer */}
      {mobileFilters && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-black/40" onClick={() => setMobileFilters(false)} />
          <div className="absolute right-0 top-0 h-full w-80 max-w-[85%] bg-white p-5 overflow-auto shadow-xl">
            <div className="flex justify-end mb-2">
              <button onClick={() => setMobileFilters(false)} className="p-2 text-brand-ink" aria-label="Close">
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" /></svg>
              </button>
            </div>
            {FilterPanel}
            <button onClick={() => setMobileFilters(false)} className="w-full mt-6 brand-gradient text-white font-semibold py-3 rounded-full">Show {filtered.length} results</button>
          </div>
        </div>
      )}
    </div>
  );
}
