"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import seed from "@/lib/seed-data.json";

const menu = seed.menu;

function Icon({ path, className = "w-6 h-6" }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
      {path}
    </svg>
  );
}

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [q, setQ] = useState("");
  const router = useRouter();

  function submitSearch(e) {
    e.preventDefault();
    router.push(`/products${q ? `?q=${encodeURIComponent(q)}` : ""}`);
    setMobileOpen(false);
  }

  return (
    <header className="sticky top-0 z-50 bg-white">
      {/* Announcement bar */}
      <div className="brand-gradient text-white text-xs sm:text-sm">
        <div className="max-w-container mx-auto px-4 py-2 flex items-center justify-center gap-2 text-center">
          <span className="font-medium">Free delivery across Malta on orders over €100</span>
          <span className="hidden sm:inline opacity-70">•</span>
          <span className="hidden sm:inline opacity-95">Cash on Delivery available</span>
        </div>
      </div>

      {/* Main header */}
      <div className="border-b border-brand-line">
        <div className="max-w-container mx-auto px-4">
          <div className="flex items-center gap-4 py-3">
            {/* Mobile menu button */}
            <button
              className="lg:hidden p-2 -ml-2 text-brand-ink"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label="Menu"
            >
              <Icon path={<><line x1="3" y1="6" x2="21" y2="6" /><line x1="3" y1="12" x2="21" y2="12" /><line x1="3" y1="18" x2="21" y2="18" /></>} />
            </button>

            {/* Logo */}
            <Link href="/" className="shrink-0">
              <Image src="/logo.png" alt="ProChimps" width={190} height={44} priority className="h-9 w-auto sm:h-10" />
            </Link>

            {/* Search */}
            <form onSubmit={submitSearch} className="hidden md:flex flex-1 max-w-xl mx-auto">
              <div className="flex w-full rounded-full border border-brand-line focus-within:border-brand-orange overflow-hidden bg-brand-cream/60">
                <input
                  value={q}
                  onChange={(e) => setQ(e.target.value)}
                  placeholder="Search for appliances, TVs, air fryers…"
                  className="flex-1 bg-transparent px-4 py-2.5 text-sm outline-none text-brand-ink placeholder:text-brand-muted"
                />
                <button type="submit" className="brand-gradient text-white px-5 flex items-center" aria-label="Search">
                  <Icon path={<><circle cx="11" cy="11" r="7" /><line x1="21" y1="21" x2="16.65" y2="16.65" /></>} className="w-5 h-5" />
                </button>
              </div>
            </form>

            {/* Right icons */}
            <div className="flex items-center gap-1 sm:gap-3 ml-auto lg:ml-0 text-brand-ink">
              <Link href="/products" className="hidden sm:flex flex-col items-center px-2 hover:text-brand-orange">
                <Icon path={<><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" /><circle cx="12" cy="7" r="4" /></>} className="w-6 h-6" />
                <span className="text-[11px] mt-0.5">Account</span>
              </Link>
              <button className="hidden sm:flex flex-col items-center px-2 hover:text-brand-orange" aria-label="Wishlist">
                <Icon path={<path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.6l-1-1a5.5 5.5 0 0 0-7.8 7.8l1 1L12 21l7.8-7.6 1-1a5.5 5.5 0 0 0 0-7.8z" />} className="w-6 h-6" />
                <span className="text-[11px] mt-0.5">Wishlist</span>
              </button>
              <button className="flex flex-col items-center px-2 hover:text-brand-orange relative" aria-label="Cart">
                <span className="relative">
                  <Icon path={<><circle cx="9" cy="21" r="1" /><circle cx="20" cy="21" r="1" /><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" /></>} className="w-6 h-6" />
                  <span className="absolute -top-2 -right-2 brand-gradient text-white text-[10px] font-bold rounded-full w-4 h-4 flex items-center justify-center">0</span>
                </span>
                <span className="text-[11px] mt-0.5">Cart</span>
              </button>
            </div>
          </div>

          {/* Mobile search */}
          <form onSubmit={submitSearch} className="md:hidden pb-3">
            <div className="flex w-full rounded-full border border-brand-line overflow-hidden bg-brand-cream/60">
              <input
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="Search products…"
                className="flex-1 bg-transparent px-4 py-2.5 text-sm outline-none"
              />
              <button type="submit" className="brand-gradient text-white px-5" aria-label="Search">
                <Icon path={<><circle cx="11" cy="11" r="7" /><line x1="21" y1="21" x2="16.65" y2="16.65" /></>} className="w-5 h-5" />
              </button>
            </div>
          </form>
        </div>
      </div>

      {/* Category nav (desktop) */}
      <nav className="hidden lg:block border-b border-brand-line bg-white">
        <div className="max-w-container mx-auto px-4">
          <ul className="flex items-center gap-1">
            {menu.map((item) => (
              <li key={item.handle}>
                <Link
                  href={item.href}
                  className="block px-3.5 py-3 text-[13.5px] font-medium text-brand-ink hover:text-brand-orange whitespace-nowrap relative group"
                >
                  {item.title}
                  <span className="absolute left-3.5 right-3.5 -bottom-px h-0.5 brand-gradient scale-x-0 group-hover:scale-x-100 transition-transform origin-left" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </nav>

      {/* Mobile menu drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-b border-brand-line bg-white shadow-card">
          <ul className="max-w-container mx-auto px-4 py-2">
            {menu.map((item) => (
              <li key={item.handle}>
                <Link
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="block py-3 text-[15px] font-medium text-brand-ink border-b border-brand-line/60 last:border-0"
                >
                  {item.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  );
}
